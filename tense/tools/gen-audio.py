#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
用 edge-tts 给 words-manifest.json 里的每条英文文本合成 MP3 到 audio/。
文件名 = 稳定哈希（djb2，与 index.html 的 hashName() 完全一致）。
这些音频会被 build-www.mjs 复制进 www/ 并打进 APK，实现离线读音。

用法：
  node tools/gen-manifest.mjs
  python tools/gen-audio.py
"""
import asyncio, os, json, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "words-manifest.json")
OUTDIR = os.path.join(ROOT, "audio")
VOICE = os.environ.get("XZ_VOICE", "en-US-AriaNeural")
CONCURRENCY = int(os.environ.get("XZ_CONC", "8"))
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("HTTP_PROXY") or None

try:
    import edge_tts
except ImportError:
    sys.exit("缺少 edge-tts，请先 `pip install edge-tts`")

_D = "0123456789abcdefghijklmnopqrstuvwxyz"
def hash_name(s):
    """djb2：h=5381; h=(h*33+code)&0xFFFFFFFF；再转 36 进制（与 JS toString(36) 一致）。"""
    h = 5381
    for ch in s:
        h = ((h * 33) + ord(ch)) & 0xFFFFFFFF
    if h == 0:
        return "0"
    out = ""
    while h > 0:
        out = _D[h % 36] + out
        h //= 36
    return out

def main():
    if not os.path.exists(MANIFEST):
        sys.exit("缺少 words-manifest.json（请先运行 node tools/gen-manifest.mjs）")
    texts = json.load(open(MANIFEST, encoding="utf-8"))
    os.makedirs(OUTDIR, exist_ok=True)
    print("待合成 %d 条 → %s（语音 %s，并发 %d）" % (len(texts), OUTDIR, VOICE, CONCURRENCY))

    sem = asyncio.Semaphore(CONCURRENCY)
    stat = {"ok": 0, "skip": 0, "fail": []}

    async def gen(text):
        path = os.path.join(OUTDIR, hash_name(text) + ".mp3")
        if os.path.exists(path) and os.path.getsize(path) > 800:
            stat["skip"] += 1
            return
        async with sem:
            for attempt in range(4):
                try:
                    await edge_tts.Communicate(text, VOICE, proxy=PROXY).save(path)
                    if os.path.getsize(path) > 800:
                        stat["ok"] += 1
                        return
                except Exception:
                    await asyncio.sleep(1.5 * (attempt + 1))
            stat["fail"].append(text)

    async def run():
        await asyncio.gather(*[gen(t) for t in texts])
    asyncio.run(run())
    print("完成：新合成 %d，跳过 %d，失败 %d" % (stat["ok"], stat["skip"], len(stat["fail"])))
    if stat["fail"]:
        print("失败（可重跑补全）:", " | ".join(stat["fail"][:10]))

if __name__ == "__main__":
    main()
