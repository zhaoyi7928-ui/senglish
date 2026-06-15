// 组装 Capacitor 的 webDir（www/）：把站点文件复制进去，供打进 APK。
// audio/ 为本地读音，由 tools/gen-audio.py 生成；若不存在则跳过（运行时回退系统 TTS）。
import { rmSync, mkdirSync, cpSync, existsSync } from "node:fs";

const SITE = ["index.html", "manifest.json", "sw.js", "data", "icons", "audio"];
const www = new URL("../www/", import.meta.url);

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const item of SITE) {
  const src = new URL("../" + item, import.meta.url);
  if (!existsSync(src)) { console.log("· 跳过（不存在）：" + item); continue; }
  cpSync(src, new URL("../www/" + item, import.meta.url), { recursive: true });
}
console.log("✓ www/ 已生成");
