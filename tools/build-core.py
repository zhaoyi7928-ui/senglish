#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把 kajweb/dict 的词书（NDJSON，每行一个单词，含音标/释义/例句）转成 data/words-core.js。
用法：python tools/build-core.py
依赖：.build/ 下解压出的 *.json（ChuZhong/GaoZhong/CET4/CET6/KaoYan）。

words-core.js 在浏览器里把这些词 push 进 window.LIBS 对应级别，并按单词去重
（已存在于 data/words.js / words-ext1.js 的精选词不会重复，且保留其例句）。
"""
import os, re, json, glob, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = os.path.join(ROOT, ".build")
OUT  = os.path.join(ROOT, "data", "words-core.js")

# 文件名关键字 -> 词库 key
LIBMAP = [("ChuZhong", "junior"), ("GaoZhong", "senior"),
          ("CET4", "cet4"), ("CET6", "cet6"), ("KaoYan", "kaoyan")]
CAP = 4000
WORD_RE = re.compile(r"^[a-zA-Z][a-zA-Z'\-]*$")

def lib_of(filename):
    base = os.path.basename(filename)
    for key, lib in LIBMAP:
        if key in base:
            return lib
    return None

def parse_entry(o):
    w = (o.get("headWord") or "").strip()
    if not w or not WORD_RE.match(w) or len(w) < 2:
        return None
    try:
        c = o["content"]["word"]["content"]
    except (KeyError, TypeError):
        return None
    trans = c.get("trans") or []
    parts, pos = [], ""
    for i, tr in enumerate(trans[:2]):
        tc = (tr.get("tranCn") or "").strip()
        if not tc:
            continue
        if not pos:
            pos = (tr.get("pos") or "").strip()
        parts.append(tc)
    mean = "；".join(parts)
    if not mean:
        return None
    if len(mean) > 40:
        mean = mean[:40] + "…"
    if pos and not pos.endswith("."):
        pos = pos + "."
    e = {"w": w}
    ph = (c.get("usphone") or c.get("phone") or c.get("ukphone") or "").strip()
    if ph:
        e["ph"] = "/" + ph + "/"
    if pos:
        e["pos"] = pos
    e["mean"] = mean
    sents = (c.get("sentence") or {}).get("sentences") or []
    for s in sents[:1]:
        en = (s.get("sContent") or "").strip()
        cn = (s.get("sCn") or "").strip()
        if en and cn:
            e["ex"] = [{"en": en, "cn": cn}]
            break
    return e

def main():
    files = sorted(glob.glob(os.path.join(BUILD, "*.json")))
    if not files:
        sys.exit("缺少词书 json（请先下载并解压到 .build/）")
    core = {}      # lib -> [entry]
    seen = {}      # lib -> set(word)
    for fp in files:
        lib = lib_of(fp)
        if not lib:
            continue
        core.setdefault(lib, []); seen.setdefault(lib, set())
        with open(fp, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                try:
                    o = json.loads(line)
                except json.JSONDecodeError:
                    continue
                e = parse_entry(o)
                if not e:
                    continue
                lw = e["w"].lower()
                if lw in seen[lib]:
                    continue
                seen[lib].add(lw)
                core[lib].append(e)
        core[lib] = core[lib][:CAP]

    payload = json.dumps(core, ensure_ascii=False, separators=(",", ":"))
    js = (
        "/* 自动生成：data/words-core.js —— 来自 kajweb/dict 词书（含音标/释义/例句）。\n"
        "   勿手改；重生成见 tools/build-core.py。 */\n"
        "(function(){\n"
        "  if(!window.LIBS) return;\n"
        "  window.LIBS.kaoyan = window.LIBS.kaoyan || {name:\"考研词汇\",icon:\"🚀\",color:\"#23a6d5\",desc:\"研究生入学考试\",words:[]};\n"
        "  var CORE = " + payload + ";\n"
        "  for(var lib in CORE){\n"
        "    var tgt = window.LIBS[lib]; if(!tgt) continue;\n"
        "    var seen = {}; tgt.words.forEach(function(x){ seen[x.w.toLowerCase()] = 1; });\n"
        "    CORE[lib].forEach(function(e){ var k=e.w.toLowerCase(); if(!seen[k]){ seen[k]=1; tgt.words.push(e); } });\n"
        "  }\n"
        "})();\n"
    )
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(js)

    print("✓ 生成 " + OUT)
    total = 0
    for lib in ["junior", "senior", "cet4", "cet6", "kaoyan"]:
        n = len(core.get(lib, []))
        total += n
        print("  %-8s %5d 词" % (lib, n))
    print("  核心词合计 %d（浏览器加载时与精选词去重后入库）" % total)

if __name__ == "__main__":
    main()
