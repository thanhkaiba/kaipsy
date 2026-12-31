package io.github.thanhkaiba.kaipsy;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Nút Back quay về màn hình trước trong ứng dụng; ở màn hình đầu tiên thì thoát.
        getOnBackPressedDispatcher()
            .addCallback(
                this,
                new OnBackPressedCallback(true) {
                    @Override
                    public void handleOnBackPressed() {
                        // Bridge là null nếu WebView của máy không khởi tạo được: khi đó chỉ việc thoát.
                        WebView webView = getBridge() == null ? null : getBridge().getWebView();
                        if (webView != null && webView.canGoBack()) {
                            webView.goBack();
                        } else {
                            finish();
                        }
                    }
                }
            );
    }
}
