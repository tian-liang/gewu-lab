#!/bin/bash
# TWA APK 打包（本地构建）：自动应答 Bubblewrap 交互问询
# 依赖：.tools/jdk-17*（Temurin JDK 17）、~/.bubblewrap（Android SDK，首次自动下载）
# 产物：app-release-signed.apk / app-release-bundle.aab
# 注意：app/src 下的 Application.java 含系统栏适配补丁，重建时勿让 Bubblewrap 重新生成覆盖
cd "$(dirname "$0")/.."
exec expect scripts/build-apk.exp
