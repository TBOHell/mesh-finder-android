package io.github.tbohell.meshfinder;

import android.os.Bundle;
import android.provider.Settings;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(BuzzPlugin.class);   // native tracking buzzes (see BuzzPlugin)
        registerPlugin(TrackingPlugin.class);   // M2: tracking service while following (see TrackingService)
        super.onCreate(savedInstanceState);
        // the way home is on disk before the radio moves (see MFStore); added in the same task as the bridge's first load,
        // so the page sees window.MFStore. If it ever doesn't, homeSave refuses and nothing on the radio changes.
        WebView wv = getBridge() != null ? getBridge().getWebView() : null;
        if (wv != null) wv.addJavascriptInterface(new MFStore(this), "MFStore");
        EdgeToEdge.enable(this);
    }

    // Reduce motion, live: the WebView reads "Remove animations" only when the process starts,
    // so pass the current setting to the page each time the app comes back (window.__mfReduceMotion).
    @Override
    public void onResume() {
        super.onResume();
        float scale = Settings.Global.getFloat(getContentResolver(), Settings.Global.ANIMATOR_DURATION_SCALE, 1f);
        WebView wv = getBridge() != null ? getBridge().getWebView() : null;
        if (wv != null) wv.evaluateJavascript("window.__mfReduceMotion && window.__mfReduceMotion(" + (scale == 0f) + ")", null);
    }
}
