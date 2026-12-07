# audioguyrecords.com — 모바일 여백·간격 다듬기 확인 (2026-12-07 · v20.0)

`audioguyrecords.com` 모바일(860px 이하) 여백·간격·정렬을 다듬은 v20.0과,
현재 실서버 v19.0을 폰 화면(390×844 기본)으로 나란히 비교하는 페이지입니다.
검색 노출 방지를 위해 `noindex`로 두었습니다.

- `index-after.html` · `faq-after.html` — v20.0 (여백 다듬기 + 푸터 정리)
- `index-before.html` · `faq-before.html` — 실서버와 같은 v19.0 그대로
- `check.html` — 두 판을 iframe으로 나란히 놓는 확인용 틀
  - `?p=index|faq` 페이지 선택, `?w=390` 폭, `?y=` 스크롤 위치,
    `?sec=company|studio|team|contact|foot` 섹션으로 이동, `?only=before|after` 한쪽만
- `style-before.css` / `style-after.css` — 두 판의 CSS
- `pkg.zip` — 실서버 업로드용(`style.css`·`index.html`·`faq.html`)

빌드: `python3 build_pages_v20.py`
