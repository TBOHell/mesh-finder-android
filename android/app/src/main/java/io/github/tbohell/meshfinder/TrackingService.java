package io.github.tbohell.meshfinder;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;

/**
 * M2 spike: keeps Mesh Finder alive while a node is followed and the phone is locked.
 *
 * A foreground service tells Android "this app is tracking"; it must show a notification.
 * The partial wake lock keeps the CPU running with the screen off, so the web code's
 * 1 s leash clock keeps ticking. Started and stopped from the web side (TrackingPlugin).
 * The notification is plain text for the spike; its real design comes in M2 step 4.
 * The notification channel is silent: buzzes come from tracking only.
 */
public class TrackingService extends Service {

    static final String CHANNEL = "tracking";
    static final String EXTRA_TEXT = "text";
    private PowerManager.WakeLock wake;

    static void ensureChannel(Context ctx) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        if (nm.getNotificationChannel(CHANNEL) != null) return;
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Tracking", NotificationManager.IMPORTANCE_LOW);
        ch.setDescription("Shown while you follow a node. Never makes a sound or vibration.");
        ch.setSound(null, null);
        ch.enableVibration(false);
        ch.setShowBadge(false);
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(ch);
    }

    private Notification build(String text) {
        Intent open = new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(android.R.drawable.ic_menu_mylocation)
            .setContentTitle("Mesh Finder")
            .setContentText(text != null ? text : "Tracking")
            .setContentIntent(pi)
            .setOngoing(true)
            .setSilent(true)
            .setOnlyAlertOnce(true)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE)
            .build();
    }

    private boolean granted(String perm) {
        return ContextCompat.checkSelfPermission(this, perm) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        ensureChannel(this);
        String text = intent != null ? intent.getStringExtra(EXTRA_TEXT) : null;
        Notification n = build(text);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            // Only claim the service types whose permission the app actually has; Android refuses the rest.
            int types = 0;
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || granted(Manifest.permission.BLUETOOTH_CONNECT)) types |= ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE;
            if (granted(Manifest.permission.ACCESS_FINE_LOCATION) || granted(Manifest.permission.ACCESS_COARSE_LOCATION)) types |= ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION;
            startForeground(1, n, types);
        } else {
            startForeground(1, n);
        }
        if (wake == null) {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            wake = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "MeshFinder:tracking");
            wake.setReferenceCounted(false);
            wake.acquire();
        }
        return START_NOT_STICKY;   // spike: if Android kills the process, the web state is gone anyway
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        // Swiped away from recents: keep running (owner decision 3). Logged so the spike can see it.
        android.util.Log.i("MeshFinder", "TrackingService: task removed, service keeps running");
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onDestroy() {
        if (wake != null && wake.isHeld()) wake.release();
        wake = null;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
