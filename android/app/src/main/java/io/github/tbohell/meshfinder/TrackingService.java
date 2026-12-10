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
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import android.text.SpannableString;
import android.text.Spanned;
import android.text.style.ForegroundColorSpan;
import android.widget.RemoteViews;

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
 * The notification (M2 step 4): the followed node, its distance and direction, and the leash bar.
 * It is posted again if swiped away.
 */
public class TrackingService extends Service {

    static final String CHANNEL = "following", OLD_CHANNEL = "tracking";
    static final String EXTRA_TEXT = "text";
    static final String ACTION_START = "io.github.tbohell.meshfinder.TRACK_START";
    static final String ACTION_CLOSED = "io.github.tbohell.meshfinder.TRACK_CLOSED";
    static final String ACTION_REPOST = "io.github.tbohell.meshfinder.TRACK_REPOST";
    static final int ID_TRACKING = 1, ID_STOPPED = 2;
    private PowerManager.WakeLock wake;

    static void ensureChannel(Context ctx) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        // v38's channel was "low" importance: Android filed it under Silent, folded away and maybe hidden on the lock screen.
        if (nm.getNotificationChannel(OLD_CHANNEL) != null) nm.deleteNotificationChannel(OLD_CHANNEL);
        if (nm.getNotificationChannel(CHANNEL) != null) return;
        // Normal importance so it shows in full and on the lock screen ("visible means armed"),
        // but no sound and no vibration: buzzes come from tracking only. Normal importance never pops up over other apps.
        NotificationChannel ch = new NotificationChannel(CHANNEL, "Following", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("Shown while you follow a node. Never makes a sound or vibration.");
        ch.setSound(null, null);
        ch.enableVibration(false);
        ch.setVibrationPattern(null);
        ch.setShowBadge(false);
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(ch);
    }

    private PendingIntent openApp() {
        Intent open = new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    // ---- what the notification shows (M2 step 4); set by TrackingPlugin.update from the web side ----

    /** One snapshot of the notification. frac < 0 means no bar (no leash set, or no position yet). */
    static final class Look {
        String title = "Mesh Finder", text = "Tracking", leash = "", fastTag = "";
        float frac = -1;
        int color = 0xFF3B82F6;
        boolean hollow = false, faded = false;
    }
    static volatile Look look = new Look();
    private static TrackingService running;

    /** Re-post the notification(s) with the current look. Called after every update while tracking. */
    static void refresh(Context ctx) {
        TrackingService s = running;
        if (s == null) return;
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        try {
            nm.notify(ID_TRACKING, s.build());
        } catch (SecurityException e) { /* no notification permission */ }
    }

    private PendingIntent repost(int code) {
        // Since Android 14 a tracking notification can be swiped away. Put it straight back: visible means armed.
        Intent i = new Intent(this, TrackingService.class).setAction(ACTION_REPOST);
        return PendingIntent.getService(this, code, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    /** The node's dot before the name: filled while heard, hollow when gone quiet or the radio is lost. */
    private static CharSequence dotTitle(Look l) {
        SpannableString t = new SpannableString((l.hollow ? "\u25CB " : "\u25CF ") + l.title);
        t.setSpan(new ForegroundColorSpan(l.color), 0, 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        return t;
    }

    /** Collapsed: the plain line. Expanded: the same line plus the leash bar (owner's pick, 2026-12-01: drawn bar). */
    private Notification build() {
        Look l = look;
        NotificationCompat.Builder b = new NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_mesh_tracker)
            .setContentTitle(l.title)      // the plain line; the colored dot only survives in the expanded layout
            .setContentText(l.text)
            .setShowWhen(false)            // "now" would only crowd out the distance
            .setContentIntent(openApp())
            .setDeleteIntent(repost(1))
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE);
        if (l.frac >= 0) {
            // Own layouts for both sizes: with only an expanded one, the Pixel kept the collapsed height and hid the bar.
            RemoteViews small = line(l), big = line(l);
            small.setViewVisibility(R.id.n_row, android.view.View.GONE);
            big.setViewVisibility(R.id.n_text, android.view.View.GONE);   // shown in the header instead (two-line limit)
            big.setTextViewText(R.id.n_leash, "leash " + l.leash);
            big.setImageViewBitmap(R.id.n_bar, bar(l));
            b.setStyle(new NotificationCompat.DecoratedCustomViewStyle()).setCustomContentView(small).setCustomBigContentView(big)
             .setSubText(l.text);   // only the expanded view has a header line
        }
        return b.build();
    }

    private RemoteViews line(Look l) {
        RemoteViews v = new RemoteViews(getPackageName(), R.layout.notif_leash);
        v.setTextViewText(R.id.n_title, dotTitle(l));
        v.setTextViewText(R.id.n_text, l.text);
        return v;
    }

    /** The node's dot: filled, or a ring when hollow. */
    private static Bitmap dot(int color, boolean hollow, int size) {
        Bitmap bm = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bm);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        float r = size / 2f;
        p.setColor(0xFFFFFFFF);   // thin light rim so the dot stands out on the bar
        c.drawCircle(r, r, r, p);
        p.setColor(color);
        if (hollow) { p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(size * 0.16f); c.drawCircle(r, r, r * 0.72f, p); }
        else c.drawCircle(r, r, r * 0.8f, p);
        return bm;
    }

    /** Option 2's bar: you at the left, the leash end mark at the right, the node's dot at its distance. */
    private static Bitmap bar(Look l) {
        int w = 1000, h = 80;
        Bitmap bm = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bm);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        float pad = 34, end = w - pad, cy = h / 2f, x = pad + Math.max(0f, Math.min(1f, l.frac)) * (end - pad);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setStrokeWidth(12);
        p.setColor(0x66888888);                       // the empty rope: mid grey, readable on light and dark shades
        c.drawLine(pad, cy, end, cy, p);
        p.setColor(l.faded ? (l.color & 0x00FFFFFF) | 0x55000000 : l.color);
        c.drawLine(pad, cy, x, cy, p);                // rope paid out so far
        p.setStrokeWidth(6);
        p.setColor(0xAA888888);
        c.drawLine(end + 14, cy - 28, end + 14, cy + 28, p);   // leash end mark
        Bitmap d = dot(l.color, l.hollow, 64);
        c.drawBitmap(d, x - 32, cy - 32, null);
        return bm;
    }

    private boolean granted(String perm) {
        return ContextCompat.checkSelfPermission(this, perm) == PackageManager.PERMISSION_GRANTED;
    }

    /** Tracking ended because the app was closed: drop the armed notification, leave a plain one. */
    private void stopAsClosed() {
        running = null;
        ensureChannel(this);
        // M3: if one of your trackers may still be in Hunt, the warning is the title (a collapsed notification shows one line;
        // studio round 2026-12-09). A long name is cut to 12 characters plus an ellipsis so "fast" always shows.
        String fast = look.fastTag == null ? "" : look.fastTag.trim(), title, body;
        if (fast.isEmpty()) { title = "Tracking stopped"; body = "App was closed. Tap to open Mesh Finder."; }
        else {
            if (fast.codePointCount(0, fast.length()) > 12) fast = fast.substring(0, fast.offsetByCodePoints(0, 12)).trim() + "\u2026";
            title = fast + "\u2019s tag may still be fast";
            body = "Tracking stopped: app was closed. Tap to set it back.";
        }
        Notification n = new NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_mesh_tracker)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setContentIntent(openApp())
            .setAutoCancel(true)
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
        if (intent != null && ACTION_REPOST.equals(intent.getAction())) {
            if (running != null) { android.util.Log.i("MeshFinder", "TrackingService: notification swiped away, posted again"); refresh(this); }
            else stopSelf();   // not tracking (late tap after a stop): nothing to show
            return START_NOT_STICKY;
        }
        getSystemService(NotificationManager.class).cancel(ID_STOPPED);   // following again: the old "stopped" note is out of date
        String text = intent != null ? intent.getStringExtra(EXTRA_TEXT) : null;
        if (text != null && running == null) { Look l = new Look(); l.title = text; l.text = ""; look = l; }
        Notification n = build();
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
        running = this;
        refresh(this);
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
        running = null;
        releaseWake();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
