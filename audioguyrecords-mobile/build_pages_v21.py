#!/usr/bin/env python3
"""audioguyrecords.com 모바일 칸 간격 축소(v21.0) before/after 페이지 생성기.

before = v20.0 (work/audioguyrecords-deploy/mobile-spacing-ga4/style.css)
after  = v21.0 (work/audioguyrecords-deploy/mobile-compact-ga4/style.css)
HTML은 after 쪽(v21)을 쓰고, 스타일 링크만 style-before/after로 바꾼다.
(HTML 차이는 ?v=20.0 → ?v=21.0 뿐이라 두 판의 마크업은 동일하다.)
"""
import hashlib
import pathlib
import re
import shutil

HERE = pathlib.Path(__file__).resolve().parent
WORK = HERE.parent.parent
BEFORE_DIR = WORK / "audioguyrecords-deploy" / "mobile-spacing-ga4"
AFTER_DIR = WORK / "audioguyrecords-deploy" / "mobile-compact-ga4"

shutil.copyfile(BEFORE_DIR / "style.css", HERE / "style-before.css")
shutil.copyfile(AFTER_DIR / "style.css", HERE / "style-after.css")


def css_tag(path: pathlib.Path) -> str:
    """CSS 내용이 바뀌면 URL도 바뀌게 해 브라우저·CDN 캐시를 피한다."""
    return hashlib.md5(path.read_bytes()).hexdigest()[:6]


def convert(html: str, variant: str, ver: str) -> str:
    cb = css_tag(HERE / f"style-{variant}.css")
    t = re.sub(r"style\.css\?v=[\d.]+",
               f"style-{variant}.css?v={ver}&b={cb}", html)
    t = t.replace('="/assets/', '="assets/')
    t = t.replace('href="/#', 'href="#')
    t = t.replace('href="/faq.html"', f'href="faq-{variant}.html"')
    t = t.replace('href="/"', f'href="{variant}.html"')
    return t


for src, outs in [("index.html", ("index-before.html", "index-after.html")),
                  ("faq.html", ("faq-before.html", "faq-after.html"))]:
    before_html = (BEFORE_DIR / src).read_text(encoding="utf-8")
    after_html = (AFTER_DIR / src).read_text(encoding="utf-8")
    (HERE / outs[0]).write_text(convert(before_html, "before", "20.0"), encoding="utf-8")
    (HERE / outs[1]).write_text(convert(after_html, "after", "21.0"), encoding="utf-8")
    for out in outs:
        print("wrote", out)

dd = HERE / "assets"
if dd.exists():
    shutil.rmtree(dd)
shutil.copytree(WORK / "audioguyrecords-prod" / "assets", dd,
                ignore=shutil.ignore_patterns("*.mp4"))
print("assets copied")
