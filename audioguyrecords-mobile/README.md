# audioguyrecords.com — 모바일 글자 크기 확인 (2026-12-06)

실서버(`audioguyrecords.com`)에 올릴 `style.css` 변경 전/후를 폰 화면(390×844)으로 비교하는 페이지입니다.
검색 노출 방지를 위해 `noindex`로 두었습니다.

- `index-after.html` · `faq-after.html` — 새 `style.css`(모바일 글자 확대) 적용본
- `index-before.html` · `faq-before.html` — 현재 라이브 `style.css` 그대로
- `check.html` — 두 판을 390×844 iframe으로 나란히 놓는 확인용 틀
  - `?p=index|faq` 페이지 선택, `?y=` 스크롤 위치, `?only=before|after` 한쪽만

서버 업로드용 실제 파일은 `work/audioguyrecords-deploy/audioguyrecords-mobile-font-ga4.zip`입니다.
이 폴더는 확인용 복사본이라 자산 경로(`/assets/` → `assets/`)만 상대 경로로 바꿔 두었습니다.
