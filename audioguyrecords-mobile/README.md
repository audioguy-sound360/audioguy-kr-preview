# audioguyrecords.com — 모바일 칸 간격 축소 확인 (2026-12-07 · v21.0)

`audioguyrecords.com` 모바일(860px 이하)에서 각 칸(섹션·카드) 사이 세로 간격이 길다는
피드백을 반영해, v20.0보다 모바일 세로 여백만 30~35% 줄인 v21.0과 v20.0을
폰 화면(390×844 기본)으로 나란히 비교하는 페이지입니다.
검색 노출 방지를 위해 `noindex`로 두었습니다.

- `index-after.html` · `faq-after.html` — v21.0 (모바일 칸 간격 축소)
- `index-before.html` · `faq-before.html` — v20.0 (직전 프리뷰)
- `check.html` — 두 판을 iframe으로 나란히 놓는 확인용 틀
  - `?p=index|faq` 페이지 선택, `?w=405` 폭, `?y=` 스크롤 위치,
    `?sec=company|studio|team|contact|foot` 섹션으로 이동, `?only=before|after` 한쪽만,
    `?dy=` 섹션 위치에 더할 스크롤
- `style-before.css` / `style-after.css` — 두 판의 CSS
- `pkg.zip` — 실서버 업로드용(`style.css`·`index.html`·`faq.html`)

빌드: `python3 build_pages_v21.py`
