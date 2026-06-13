// 组装 Capacitor 的 webDir（www/）：把站点文件复制进去，供打进 APK。
// 用法：node tools/build-www.mjs
import { rmSync, mkdirSync, cpSync } from "node:fs";

// 需要打进 App 的站点文件 / 目录（相对仓库根目录）
const SITE = ["index.html", "manifest.json", "sw.js", "data", "icons"];
const www = new URL("../www/", import.meta.url);

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const item of SITE) {
  cpSync(new URL("../" + item, import.meta.url), new URL("../www/" + item, import.meta.url), { recursive: true });
}
console.log("✓ www/ 已生成（站点文件已复制，供 Capacitor 打包）");
