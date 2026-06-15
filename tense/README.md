# 小壮学时态 ⏳

一个**单文件、离线可用**的英语时态学习 App：4×4 共 16 种时态的构成、用法、标志词、例句，配三种练习与不规则动词表。手机浏览器打开即用，也可用 Capacitor 打成安卓 APK。

## ✨ 功能
- **时态地图**：现在 / 过去 / 将来 / 过去将来 × 一般 / 进行 / 完成 / 完成进行，4×4 共 **16 种时态**，点格子学、学过点亮。
- **学时态**：每种时态给出 ⏳构成公式、肯定/否定/疑问句型、用法要点、🔑标志词、中英例句（谓语高亮 + 🔊朗读）。
- **练习三题型**：🔤 选词填空、🔍 判断时态、🔁 动词变位；即时判分并给出解析与积分。
- **不规则动词表**：60+ 常见动词的原形 / 过去式 / 过去分词 / 中文，支持搜索与朗读。
- **本地读音**：例句与单词读音**优先播放打进安装包的本地 MP3**（edge-tts 神经语音，离线、不依赖系统 TTS），缺失时回退浏览器语音合成。
- 进度、积分、连续天数与练习正确率统计，数据存本地。

## 📁 结构
```
index.html              主程序（双击即用）
data/tenses.js          16 种时态数据
data/verbs.js           不规则动词
data/practice.js        练习题库
manifest.json / sw.js   PWA
tools/gen-manifest.mjs   导出朗读文本清单
tools/gen-audio.py       edge-tts 合成本地读音（文件名=句子哈希，与 index.html 一致）
tools/build-www.mjs      组装 www/（供 Capacitor 打包）
.github/workflows/build-apk.yml   GitHub Actions 云端构建 APK
```

## 🚀 本地使用
- 双击 `index.html` 即可（数据存浏览器本地）。
- 或起静态服务器（PWA 需 http）：`python -m http.server 5601` → 访问 `http://localhost:5601`。

## 📦 打成安卓 APK（GitHub Actions 云端构建，本机无需安卓环境）
1. 推送本仓库到 GitHub。
2. 进 **Actions** → 工作流「构建离线 APK」自动运行（或手动 Run workflow）。
3. 运行结束后在底部 **Artifacts** 下载 `xiaozhuang-tense-apk`，解压得 `app-debug.apk`，传安卓手机安装。

> CI 会先用 edge-tts 合成全部例句/单词读音（按清单哈希缓存），再用 Capacitor 打包，音频随 APK 一起离线可用。
