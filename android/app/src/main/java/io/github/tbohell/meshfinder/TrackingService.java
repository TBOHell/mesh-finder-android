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
 * M2: keeps Mesh Finder alive while a node is followed and the phone is in the pocket.
 *
 * A foreground service tells Android "this app is tracking"; it must show a notification, and
 * that notification is the "visible means armed" sign. The partial wake lock keeps the CPU running
 * with the screen off, so the web code's 1 s leash clock keeps ticking. Started and stopped from
 * the web side through TrackingPlugin. The channel is silent: buzzes come from tracking only.
 *
 * ACTION_CLOSED (the app's screen was destroyed, or the task was swiped away): the web code is
 * gone, so nothing is watching. Stop, and say so with a plain silent notification (option B).
 * The notification design (leash bar) comes in M2 step 4.
 */
public class TrackingService extends Service {

    static final String CHANNEL = "tracking";
    static final String EXTRA_TEXT = "text";
    static final String ACTION_START = "io.github.tbohell.meshfinder.TRACK_START";
    static final String ACTION_CLOSED = "io.github.tbohell.meshfinder.TRACK_CLOSED";
    static final int ID_TRACKING = 1, ID_STOPPED = 2;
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

    private PendingIntent openApp() {
        Intent open = new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private Notification build(String text) {
        PendingIntent pi = openApp();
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

    /** Tracking ended because the app was closed: drop the armed notification, leave a plain one. */
    private void stopAsClosed() {
        ensureChannel(this);
        Notification n = new NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(android.R.drawable.ic_menu_mylocation)
            .setContentTitle("Tracking stopped")
            .setContentText("App was closed. Tap to open Mesh Finder.")
            .setContentIntent(openApp())
            .setAutoCancel(true)
            .setSilent(true)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .build();
        releaseWake();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) stopForeground(STOP_FOREGROUND_REMOVE); else stopForeground(true);
        try { getSystemService(NotificationManager.class).notify(ID_STOPPED, n); } catch (SecurityException e) { /* no notification permission */ }
        stopSelf();
    }

    private void releaseWake() {
        if (wake != null && wake.isHeld()) wake.release();
        wake = null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        ensureChannel(this);
        if (intent != null && ACTION_CLOSED.equals(intent.getAction())) {
            // sent with a plain startService by TrackingPlugin when the app's screen is destroyed
            stopAsClosed();
            return START_NOT_STICKY;
        }
        getSystemService(NotificationManager.class).cancel(ID_STOPPED);   // following again: the old "stopped" note is out of date
        String text = intent != null ? intent.getStringExtra(EXTRA_TEXT) : null;
        Notification n = build(text);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            // Only claim the service types whose permission the app actually has; Android refuses the rest.
            int types = 0;
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || granted(Manifest.permission.BLUETOOTH_CONNECT)) types |= ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE;
            if (granted(Manifest.permission.ACCESS_FINE_LOCATION) || granted(Manifest.permission.ACCESS_COARSE_LOCATION)) types |= ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION;
            startForeground(ID_TRACKING, n, types);
        } else {
            startForeground(ID_TRACKING, n);
        }
        if (wake == null) {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            wake = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "MeshFinder:tracking");
            wake.setReferenceCounted(false);
            wake.acquire();
        }
        return START_NOT_STICKY;   // if Android kills the process, the web code is gone too; never come back looking armed
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        // Swiped away from recents: the web view is destroyed with the activity, so tracking ends, visibly (option B).
        android.util.Log.i("MeshFinder", "TrackingService: task removed, tracking stopped");
        stopAsClosed();
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onDestroy() {
        releaseWake();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
