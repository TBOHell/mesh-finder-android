package io.github.tbohell.meshfinder;

import android.content.Context;
import android.content.SharedPreferences;
import android.webkit.JavascriptInterface;

/* Durable storage for records that must survive a kill the moment after they are written (the guest pass's way home).
   WebView localStorage reaches disk seconds late; SharedPreferences commit() returns only once the file is written.
   Exposed to the page as window.MFStore; calls are synchronous. */
public class MFStore {
    private final SharedPreferences prefs;

    MFStore(Context context) {
        prefs = context.getApplicationContext().getSharedPreferences("meshfinder.durable", Context.MODE_PRIVATE);
    }

    @JavascriptInterface
    public boolean put(String key, String value) {
        return prefs.edit().putString(key, value).commit();
    }

    @JavascriptInterface
    public String get(String key) {
        return prefs.getString(key, null);
    }

    @JavascriptInterface
    public boolean remove(String key) {
        return prefs.edit().remove(key).commit();
    }
}
