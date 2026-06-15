// 收集 App 里需要朗读的英文文本（例句 + 动词原形 + 判断时态题句），
// 去重后导出 words-manifest.json，供 tools/gen-audio.py 合成本地读音。
// 用法：node tools/gen-manifest.mjs
import { readFileSync, writeFileSync } from "node:fs";

const FILES = ["data/tenses.js", "data/verbs.js", "data/practice.js"];
const window = {};
for (const f of FILES) {
  const code = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
  new Function("window", code)(window);
}
const texts = new Set();
for (const t of (window.TENSES || [])) for (const e of (t.ex || [])) if (e.en) texts.add(e.en);
for (const v of (window.VERBS || [])) if (v.base) texts.add(v.base);
for (const p of ((window.PRACTICE && window.PRACTICE.identify) || [])) if (p.q) texts.add(p.q);

const list = [...texts];
writeFileSync(new URL("../words-manifest.json", import.meta.url), JSON.stringify(list));
console.log("✓ words-manifest.json：" + list.length + " 条朗读文本");
