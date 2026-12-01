package io.github.tbohell.meshfinder;

import android.Manifest;
import android.content.Intent;
import android.os.Build;
import android.view.View;
import android.webkit.WebView;

import androidx.core.content.ContextCompat;

import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/**
 * M2: the web side starts the tracking service when following starts and stops it when following stops.
 * start({ text }) asks for the notification permission first (Android 13+); the service runs either way,
 * but without the permission its notification is hidden.
 */
@CapacitorPlugin(
    name = "Tracking",
    permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) }
)
public class TrackingPlugin extends Plugin {

    private boolean tracking = false;

    /*
     * Spike: Chromium pauses a hidden page's JavaScript about 60 s after the app stops being visible
     * (measured, with the service and a CPU wake lock up). While tracking, tell the web view its window
     * is still visible after the activity stops, so the leash clock keeps running in the pocket.
     */
    @Override
    protected void handleOnStop() {
        super.handleOnStop();
        if (!tracking) return;
        final WebView wv = getBridge().getWebView();
        wv.postDelayed(() -> { if (tracking) wv.dispatchWindowVisibilityChanged(View.VISIBLE); }, 300);
    }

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
        startService(call);
    }

    private void startService(PluginCall call) {
        // Keep the web view's renderer at full priority while hidden, so Android doesn't starve it.
        WebView wv = getBridge().getWebView();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) wv.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        Intent i = new Intent(getContext(), TrackingService.class).putExtra(TrackingService.EXTRA_TEXT, call.getString("text", "Tracking"));
        ContextCompat.startForegroundService(getContext(), i);
        tracking = true;
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        tracking = false;
        getContext().stopService(new Intent(getContext(), TrackingService.class));
        WebView wv = getBridge().getWebView();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) wv.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);
        call.resolve();
    }
}
