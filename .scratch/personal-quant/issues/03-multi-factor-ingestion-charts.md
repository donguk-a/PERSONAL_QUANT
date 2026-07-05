Status: resolved

## Parent
PRD.md

## What to build
멀티팩터 데이터(펀더멘털/기술적/매크로) 수집 및 TradingView 인터랙티브 차트 시각화.
FastAPI에서 PER, PBR, ROE, RSI, 이동평균선, 볼린저 밴드, FRED 환율/금리 수집 및 피처 생성. Next.js 프론트엔드에 TradingView Lightweight Charts 탑재.

## Acceptance criteria
- [x] `/api/stock/{ticker}/chart` 에서 캔들 및 기술적 보조지표 데이터 반환
- [x] FRED API 환율 및 거시지표 연동 완료
- [x] 대시보드 내 TradingView 차트 인터랙티브 줌/팬 정상 렌더링

## Answer
FastAPI `/api/stock/{ticker}/chart` 엔드포인트 구현 및 `src/ChartModal.tsx` 내 TradingView Lightweight Charts v5 연동 완료.


## Blocked by
- 01-portfolio-dashboard-shell.md
