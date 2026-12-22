# CLAUDE.md

이 파일은 Claude Code가 이 리포에서 작업할 때 참고하는 안내서다.

## Project Overview

**이전됨 (2026-12-22).** 기구표 메이커는 조직도 앱 리포 `mogoon/orgchart-pwa`(로컬 폴더 `directory`)의 `print.html`로 병합되었다. 이 리포는 옛 주소 https://mogoon.github.io/orgchart/ 를 https://dir.grooveplay.net/ 으로 보내는 역할만 한다.

## Project Structure

- `index.html` — 리다이렉트 안내 페이지. `localStorage`에 옛 작업(`orgchart:v3`)이 있으면 JSON으로 내려받을 기회를 주고, 없으면 바로 이동
- `sw.js` — 예전에 설치된 서비스워커 캐시를 지우고 등록을 해제하는 정리용 워커
- `manifest.json`, `icon-*.png`, `icon.svg` — 옛 PWA 자산(더 이상 연결되지 않음)

## Notes for Claude

- 기구표 기능 수정은 이 리포가 아니라 `directory` 리포의 `print.html`에서 할 것.
- 병합 전 앱 코드는 커밋 `51305ca`에 남아 있다.
- `sw.js`를 지우지 말 것 — 예전 방문자의 브라우저에 남은 서비스워커가 이 파일을 받아야 스스로 해제된다.
