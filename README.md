# 小壮学英语 💪

一个**单文件、离线可用**的英语单词学习 App：按艾宾浩斯遗忘曲线安排复习，含分级词库、多题型测试和错词本。手机浏览器打开即用，也可用 Capacitor 打成安卓 APK。

## ✨ 功能
- **多用户**：每个用户独立的学习记录、积分、复习计划。
- **单词卡片**：音标 + 🔊点击发音、中文释义、过去式/分词/复数等词形变化、中英例句（例句也可朗读）。
  - 读音**优先播放打进安装包的本地 MP3**（edge-tts 神经语音，离线、不依赖系统 TTS）；本地缺失时才回退浏览器语音合成。音频由 CI 用 `tools/gen-audio.py` 生成（约 6500 个去重单词），不入库。
- **每日目标 + 积分**：设置每天学习量，完成当日目标撒花并奖励积分，连续学习记 streak。
- **艾宾浩斯复习**：新词在第 1/2/4/7/15/30 天自动排复习；「记得」进阶，「忘了」回到第一阶段；全部通过标记「已掌握」。
- **分级词库**：小学 / 初中 / 高中 / 四级 / 六级，进度各自独立，可随时切换。
- **测试中心（4 种题型）**：⌨️ 拼写、🔘 选择题（看词选义）、🇨🇳 中译英、🎧 听写句子。
- **错词本**：测试拼错、复习点「忘了」的词自动收录；**错词会被重新排进艾宾浩斯复习**；答对自动移出，形成「错→练→清」闭环。

## 📁 目录结构
```
index.html              主程序（双击即用）
data/words.js           基础词库
data/words-ext1.js      词库扩展包 #1（push 追加，以后可继续加 ext2/ext3…）
manifest.json / sw.js   PWA：可“添加到主屏幕”、离线缓存
icons/icon.svg          应用图标
capacitor.config.json   Capacitor 配置（webDir = www）
tools/build-www.mjs      组装 www/（把站点文件复制进去供打包）
.github/workflows/build-apk.yml   GitHub Actions：云端构建 APK
```

## 🚀 本地使用 / 开发
- 直接双击 `index.html` 用浏览器打开即可（数据存浏览器本地）。
- 或起个静态服务器（PWA、Service Worker 需要 http）：
  ```bash
  python -m http.server 5599
  # 然后访问 http://localhost:5599
  ```
- 手机：与电脑同一 WiFi，访问 `http://<电脑IP>:5599`，再「添加到主屏幕」。

## 📦 打成安卓 APK（GitHub Actions 云端构建，本机无需安卓环境）
1. 把本仓库推送到 GitHub（已含 `.github/workflows/build-apk.yml`）。
2. 进入仓库 **Actions** 页，工作流「构建离线 APK」会在 push 后自动运行，或点 **Run workflow** 手动触发。
3. 运行结束后，在该次运行页面底部 **Artifacts** 下载 `xiaozhuang-english-apk`，解压得到 `app-debug.apk`，传到安卓手机安装即可。

> CI 在 ubuntu 上自动安装 Node + JDK 17 + Android SDK，用 `tools/build-www.mjs` 组装 `www/`，再 `npx cap add android` + `gradlew assembleDebug` 打包。`node_modules/`、`www/`、`android/` 均由 CI 重建，不入库。

### 想本机出包（可选，需自备环境）
需要 **JDK 17** 和 **Android Studio / SDK**，然后：
```bash
npm install
npm run add:android      # 组装 www/ 并添加 android 平台
npx cap open android     # 用 Android Studio 打开并 Build APK
```
自定义应用图标：放一张 1024×1024 的 `assets/icon.png` 后重跑生成步骤。

## ➕ 扩充词库
往 `data/words.js` 对应级别的 `words` 数组里加对象，或新建 `data/words-ext2.js` 用 `window.LIBS.<级别>.words.push(...)` 追加，并在 `index.html`、`sw.js`、`tools/build-www.mjs` 中引入/包含即可。单词对象格式：
```js
{ w:"apple", ph:"/ˈæpl/", pos:"n.", mean:"苹果",
  forms:{复数:"apples"},                       // 可选
  ex:[{en:"I eat an apple.", cn:"我吃一个苹果。"}] } // 可选
```
