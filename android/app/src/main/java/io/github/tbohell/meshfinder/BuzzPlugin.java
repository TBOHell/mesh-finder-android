package io.github.tbohell.meshfinder;

import android.content.Context;
import android.media.AudioAttributes;
import android.os.Build;
import android.os.VibrationAttributes;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;

import com.getcapacitor.JSArray;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Tracking buzzes, played natively.
 *
 * The WebView's navigator.vibrate is ignored until the user has tapped the page since the app
 * started, so a leash alert after a restart could stay silent. This plays the same patterns
 * with no such rule. Pattern format is the web one: [on, off, on, ...] in ms, or a single number.
 *
 * Usage is ALARM: these buzzes are tracking alerts the user armed by following a node
 * (one signal = one meaning; the app never buzzes for UI), so they still play in silent mode.
 */
@CapacitorPlugin(name = "Buzz")
public class BuzzPlugin extends Plugin {

    private Vibrator vibrator() {
        Context ctx = getContext();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            VibratorManager vm = (VibratorManager) ctx.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
            return vm != null ? vm.getDefaultVibrator() : null;
        }
        return (Vibrator) ctx.getSystemService(Context.VIBRATOR_SERVICE);
    }

    @PluginMethod
    public void play(PluginCall call) {
        Vibrator v = vibrator();
        if (v == null || !v.hasVibrator()) {
            call.reject("No vibrator.");
            return;
        }
        JSArray arr = call.getArray("pattern", new JSArray());
        long[] timings = new long[arr.length() + 1];   // Android waveforms start with an "off" delay
        long total = 0;
        try {
            for (int i = 0; i < arr.length(); i++) {
                long ms = Math.max(0, Math.min(60000, arr.getLong(i)));   // clamp: never negative, never over a minute per step
                timings[i + 1] = ms;
                total += ms;
            }
        } catch (Exception e) {
            call.reject("Bad pattern.");
            return;
        }
        if (total == 0) {
            v.cancel();
            call.resolve();
            return;
        }
        VibrationEffect effect = VibrationEffect.createWaveform(timings, -1);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            v.vibrate(effect, VibrationAttributes.createForUsage(VibrationAttributes.USAGE_ALARM));
        } else {
            v.vibrate(effect, new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
        }
        call.resolve();
    }
}
