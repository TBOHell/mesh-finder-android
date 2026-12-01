package io.github.tbohell.meshfinder;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(BuzzPlugin.class);   // native tracking buzzes (see BuzzPlugin)
        registerPlugin(TrackingPlugin.class);   // M2: tracking service while following (see TrackingService)
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }
}
