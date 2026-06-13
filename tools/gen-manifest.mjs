// 解析 data/*.js 里的全部词库，导出去重后的单词清单 words-manifest.json（供 gen-audio.py 用）。
// 用法：node tools/gen-manifest.mjs
import { readFileSync, writeFileSync } from "node:fs";

const FILES = ["data/words.js", "data/words-ext1.js", "data/words-core.js"];
const window = {};
for (const f of FILES) {
  const code = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
  // 这些数据文件以 window.LIBS 为入口，用受控的 window 执行即可收集
  new Function("window", code)(window);
}
const set = new Set();
for (const lib in (window.LIBS || {})) {
  for (const it of window.LIBS[lib].words) {
    if (it && it.w) set.add(it.w);
  }
}
const words = [...set].sort();
writeFileSync(new URL("../words-manifest.json", import.meta.url), JSON.stringify(words));
console.log("✓ words-manifest.json：" + words.length + " 个去重单词");
