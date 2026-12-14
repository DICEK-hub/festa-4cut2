# FESTA 4CUT 2 — iPad PWA & Canon SELPHY CP1500 AirPrint

학교 축제 포토부스(`festa-4cut`)를 기반으로 아이패드 홈 화면 전체 화면(PWA) 및 캐논 셀피 CP1500 직통 AirPrint 인쇄에 최적화한 정적 배포 저장소입니다.

- 배포 주소: https://dicek-hub.github.io/festa-4cut2/
- 원본 기반: https://github.com/DICEK-hub/festa-4cut

## 주요 개선 사항

1. **상대 경로(`./`) 기반 정적 자산 참조**
   - `index.html`, `manifest.json`, JS 번들의 모든 자산 경로를 상대 경로(`./`)로 통일하여 GitHub Pages 하위 경로(`/festa-4cut2/`)에서도 깨지지 않습니다.
2. **아이패드 홈 화면 웹앱(PWA) 키오스크 최적화**
   - `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style="black-translucent"`, `apple-mobile-web-app-title="Festa 4Cut"` 메타 태그 적용
   - `maximum-scale=1.0, user-scalable=no, viewport-fit=cover` 뷰포트 및 `manifest.json`(`display: standalone`, `start_url: ./`), `apple-touch-icon.png` 연결
   - `overscroll-behavior: none; touch-action: manipulation;` 적용으로 키오스크 터치 안정성 강화
3. **캐논 셀피 CP1500 직통 AirPrint 인쇄**
   - 기존 공유 시트(`navigator.share`) 우회 방식을 제거하고, **인쇄하기** 버튼 클릭 시 합성된 4컷 이미지를 인쇄 전용 영역(`.print-area`)에 세팅한 뒤 즉시 `window.print()` 실행
   - `@media print`에 `@page { size: 4in 6in; margin: 0; }` 고정 및 UI 전체 `display: none` 처리
   - CP1500 AirPrint 오버스캔(3~5%) 대비 약 3.5% 안전 여백(`padding: 0.21in 0.14in`) 적용
