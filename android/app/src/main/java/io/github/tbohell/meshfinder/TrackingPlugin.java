package io.github.tbohell.meshfinder;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Looper;
import android.view.View;
import android.webkit.WebView;

import androidx.core.content.ContextCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/**
 * M2: tracking while the phone is in the pocket.
 *
 * The web side calls start({ text }) when following starts and stop() when it stops.
 * While tracking:
 *  - TrackingService keeps the app alive and shows the "armed" notification.
 *  - When the app stops being visible (locked, screen off, another app in front) the web side gets
 *    a "pocket" event { on: true }; when it is visible again, { on: false }.
 *  - Chromium pauses a hidden page's JavaScript about 60 s after it is hidden (measured on the
 *    Pixel 8a, even with the service and a CPU wake lock). So the web view is told its window is
 *    still visible, and the leash clock keeps running.
 *  - In the pocket, phone GPS comes from here about every 5 s ("fix" events) instead of the web view.
 *  - If the app's screen is destroyed (swiped away from recents, or closed with Back), the web code
 *    is gone, so tracking ends visibly: the service shows "Tracking stopped - app was closed".
 */
@CapacitorPlugin(
    name = "Tracking",
    permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) }
)
public class TrackingPlugin extends Plugin {

    static final long POCKET_GPS_MS = 5000;   // spec: about every 5 s in the pocket (battery to be measured)

    private boolean tracking = false;
    private boolean inPocket = false;
    private LocationListener gpsListener;

    // ---- web side calls ----

    @PluginMethod
    public void start(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "afterNotifPermission");
            return;
        }
        startService(call);
    }

    @PermissionCallback
    private void afterNotifPermission(PluginCall call) {
        startService(call);   // runs either way; without the permission the notification is hidden
    }

    private void startService(PluginCall call) {
        WebView wv = getBridge().getWebView();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) wv.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        Intent i = new Intent(getContext(), TrackingService.class)
            .setAction(TrackingService.ACTION_START)
            .putExtra(TrackingService.EXTRA_TEXT, call.getString("text", "Tracking"));
        ContextCompat.startForegroundService(getContext(), i);
        tracking = true;
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        tracking = false;
        stopPocketGps();
        getContext().stopService(new Intent(getContext(), TrackingService.class));
        WebView wv = getBridge().getWebView();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) wv.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);
        call.resolve();
    }

    /** M2 step 4: what the notification shows. Sent by the web side only when something visible changed. */
    @PluginMethod
    public void update(PluginCall call) {
        TrackingService.Look l = new TrackingService.Look();
        l.title = call.getString("title", "Mesh Finder");
        l.text = call.getString("text", "");
        l.leash = call.getString("leash", "");
        l.fastTag = call.getString("fastTag", "");
        Double f = call.getDouble("frac");
        l.frac = f != null ? f.floatValue() : -1f;
        try { l.color = android.graphics.Color.parseColor(call.getString("color", "#3B82F6")); } catch (IllegalArgumentException e) { /* keep default */ }
        l.hollow = Boolean.TRUE.equals(call.getBoolean("hollow", false));
        l.faded = Boolean.TRUE.equals(call.getBoolean("faded", false));
        TrackingService.look = l;
        TrackingService.refresh(getContext());
        call.resolve();
    }

    // ---- app visibility ----

    @Override
    protected void handleOnStop() {
        super.handleOnStop();
        setPocket(true);
        if (!tracking) return;
        final WebView wv = getBridge().getWebView();
        wv.postDelayed(() -> { if (tracking && inPocket) wv.dispatchWindowVisibilityChanged(View.VISIBLE); }, 300);
        startPocketGps();
    }

    @Override
    protected void handleOnStart() {
        super.handleOnStart();
        stopPocketGps();
        setPocket(false);
    }

    @Override
    protected void handleOnDestroy() {
        // The web view goes with the activity: nothing can watch any more. End tracking visibly (owner decision, option B).
        if (tracking) {
            tracking = false;
            stopPocketGps();
            Intent i = new Intent(getContext(), TrackingService.class).setAction(TrackingService.ACTION_CLOSED);
            try { getContext().startService(i); } catch (Exception e) { getContext().stopService(new Intent(getContext(), TrackingService.class)); }
        }
        super.handleOnDestroy();
    }

    private void setPocket(boolean on) {
        if (on == inPocket) return;
        inPocket = on;
        JSObject d = new JSObject();
        d.put("on", on);
        notifyListeners("pocket", d);
    }

    // ---- phone GPS in the pocket ----

    private void startPocketGps() {
        if (gpsListener != null) return;
        Context ctx = getContext();
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) return;
        LocationManager lm = (LocationManager) ctx.getSystemService(Context.LOCATION_SERVICE);
        if (lm == null || !lm.isProviderEnabled(LocationManager.GPS_PROVIDER)) return;
        gpsListener = new LocationListener() {
            @Override public void onLocationChanged(Location l) {
                JSObject d = new JSObject();
                d.put("latitude", l.getLatitude());
                d.put("longitude", l.getLongitude());
                d.put("accuracy", l.hasAccuracy() ? l.getAccuracy() : null);
                d.put("heading", l.hasBearing() ? l.getBearing() : null);
                d.put("speed", l.hasSpeed() ? l.getSpeed() : null);
                d.put("t", l.getTime());
                notifyListeners("fix", d);
            }
            // spelled out: on older Android these are not default methods
            @Override public void onStatusChanged(String provider, int status, Bundle extras) {}
            @Override public void onProviderEnabled(String provider) {}
            @Override public void onProviderDisabled(String provider) {}
        };
        try {
            lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, POCKET_GPS_MS, 0f, gpsListener, Looper.getMainLooper());
        } catch (SecurityException e) {
            gpsListener = null;
        }
    }

    private void stopPocketGps() {
        if (gpsListener == null) return;
        LocationManager lm = (LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);
        if (lm != null) lm.removeUpdates(gpsListener);
        gpsListener = null;
    }
}
