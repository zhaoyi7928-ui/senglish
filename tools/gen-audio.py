#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
用 edge-tts（微软神经语音）给 words-manifest.json 里的每个单词合成 MP3 到 audio/。
这些音频会被 tools/build-www.mjs 复制进 www/ 并打进 APK，实现离线读音、不依赖系统 TTS。
文件名规则需与 index.html 的 audioName() 一致：小写后把非 [a-z0-9] 连续字符换成下划线。

用法：
  node tools/gen-manifest.mjs           # 先生成 words-manifest.json
  python tools/gen-audio.py             # 再合成（跳过已存在，可反复重跑补全）
环境变量：
  XZ_VOICE   覆盖语音（默认 en-US-AriaNeural）
  XZ_CONC    并发数（默认 10）
  HTTP(S)_PROXY 自动用于连接
"""
import asyncio, os, re, json, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "words-manifest.json")
OUTDIR = os.path.join(ROOT, "audio")
VOICE = os.environ.get("XZ_VOICE", "en-US-AriaNeural")
CONCURRENCY = int(os.environ.get("XZ_CONC", "10"))
PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("HTTP_PROXY") or None

try:
    import edge_tts
except ImportError:
    sys.exit("缺少 edge-tts，请先 `pip install edge-tts`")

def audio_name(w):
    return re.sub(r"[^a-z0-9]+", "_", w.lower())

def main():
    if not os.path.exists(MANIFEST):
        sys.exit("缺少 words-manifest.json（请先运行 node tools/gen-manifest.mjs）")
    words = json.load(open(MANIFEST, encoding="utf-8"))
    os.makedirs(OUTDIR, exist_ok=True)
    print("待合成 %d 词 → %s（语音 %s，并发 %d）" % (len(words), OUTDIR, VOICE, CONCURRENCY))

    sem = asyncio.Semaphore(CONCURRENCY)
    stat = {"ok": 0, "skip": 0, "fail": []}
    total = len(words)

    async def gen(w):
        path = os.path.join(OUTDIR, audio_name(w) + ".mp3")
        if os.path.exists(path) and os.path.getsize(path) > 800:
            stat["skip"] += 1
            return
        async with sem:
            for attempt in range(4):
                try:
                    await edge_tts.Communicate(w, VOICE, proxy=PROXY).save(path)
                    if os.path.getsize(path) > 800:
                        stat["ok"] += 1
                        if (stat["ok"] + stat["skip"]) % 500 == 0:
                            print("  进度 %d/%d" % (stat["ok"] + stat["skip"], total))
                        return
                except Exception:
                    await asyncio.sleep(1.5 * (attempt + 1))
            stat["fail"].append(w)

    async def run():
        await asyncio.gather(*[gen(w) for w in words])

    asyncio.run(run())
    print("完成：新合成 %d，跳过 %d，失败 %d" % (stat["ok"], stat["skip"], len(stat["fail"])))
    if stat["fail"]:
        print("失败词（可重跑补全）:", " ".join(stat["fail"][:40]))

if __name__ == "__main__":
    main()
