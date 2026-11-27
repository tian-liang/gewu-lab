/*
 * Copyright 2020 Google Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
package com.tianliang.gewulab;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;

public class Application extends android.app.Application {

  private static final int BAR_COLOR = 0xFFF7F5F2; // 与网页背景一致

  @Override
  public void onCreate() {
      super.onCreate();
      registerActivityLifecycleCallbacks(new ActivityLifecycleCallbacks() {

          @Override
          public void onActivityCreated(final Activity activity, Bundle savedInstanceState) {
              View decor = activity.getWindow().getDecorView();

              // 1) 系统栏与网页背景同色、图标用深色
              if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                  activity.getWindow().setStatusBarColor(BAR_COLOR);
                  activity.getWindow().setNavigationBarColor(BAR_COLOR);
              }
              if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                  int flags = decor.getSystemUiVisibility();
                  flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                  if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                      flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                  }
                  decor.setSystemUiVisibility(flags);
              }

              // 2) 强制内容铺满（edge-to-edge），所有 Android 版本行为一致：
              //    Android 15+ 由系统强制；低版本用布局 flag 打开
              if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                  activity.getWindow().setDecorFitsSystemWindows(false);
              } else {
                  decor.setSystemUiVisibility(
                      decor.getSystemUiVisibility()
                          | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                          | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                          | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
              }

              // 3) 用 insets 补内边距，让内容让开状态栏/导航栏
              final View content = activity.findViewById(android.R.id.content);
              if (content == null) return;
              content.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                  @Override
                  public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                      v.setPadding(
                          insets.getSystemWindowInsetLeft(),
                          insets.getSystemWindowInsetTop(),
                          insets.getSystemWindowInsetRight(),
                          insets.getSystemWindowInsetBottom());
                      return insets.consumeSystemWindowInsets();
                  }
              });
              content.requestApplyInsets();
          }

          @Override public void onActivityStarted(Activity activity) {}
          @Override public void onActivityResumed(Activity activity) {}
          @Override public void onActivityPaused(Activity activity) {}
          @Override public void onActivityStopped(Activity activity) {}
          @Override public void onActivitySaveInstanceState(Activity activity, Bundle outState) {}
          @Override public void onActivityDestroyed(Activity activity) {}
      });
  }
}
