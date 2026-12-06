#!/usr/bin/env python3
"""audioguyrecords.com 모바일 글자 크기 확인용 before/after 페이지 생성기.

사용: python3 build_pages.py [css버전]
- work/audioguyrecords-prod/index.html·faq.html을 복사해 before/after 두 판을 만든다.
- before는 지금 라이브 style.css(work/audioguyrecords-deploy/upload/style.css),
  after는 작업본(work/audioguyrecords-prod/style.css)을 쓴다.
- 사이트 루트 기준 절대경로(/assets/, /#...)만 상대경로로 바꾼다(레이아웃은 동일).
"""
import pathlib
import re
import shutil
import sys

HERE = pathlib.Path(__file__).resolve().parent
PROD = HERE.parent / "audioguyrecords-prod"
LIVE_CSS = HERE.parent / "audioguyrecords-deploy" / "upload" / "style.css"

ver = sys.argv[1] if len(sys.argv) > 1 else "1"

shutil.copyfile(LIVE_CSS, HERE / "style-before.css")
shutil.copyfile(PROD / "style.css", HERE / "style-after.css")


def convert(html: str, variant: str) -> str:
    t = re.sub(r"style\.css\?v=[\d.]+", f"style-{variant}.css?v={ver}", html)
    t = t.replace('="/assets/', '="assets/')
    t = t.replace('href="/#', 'href="#')
    t = t.replace('href="/faq.html"', f'href="faq-{variant}.html"')
    t = t.replace('href="/"', f'href="{variant}.html"')
    return t


for src, outs in [("index.html", ("index-before.html", "index-after.html")),
                  ("faq.html", ("faq-before.html", "faq-after.html"))]:
    html = (PROD / src).read_text(encoding="utf-8")
    for variant, out in zip(("before", "after"), outs):
        (HERE / out).write_text(convert(html, variant), encoding="utf-8")
        print("wrote", out)

# 자산(영상 원본 mp4는 확인에 필요 없어 뺀다)
dd = HERE / "assets"
if dd.exists():
    shutil.rmtree(dd)
shutil.copytree(PROD / "assets", dd, ignore=shutil.ignore_patterns("*.mp4"))
print("assets copied")
