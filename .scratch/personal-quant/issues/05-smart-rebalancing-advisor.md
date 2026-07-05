Status: resolved

## Parent
PRD.md

## What to build
스마트 포트폴리오 리밸런싱 어드바이저 및 차트 손절/익절가 타겟 라인 시각화.
ML 기대수익률과 변동성 기반으로 리밸런싱 비중 조절 제안("애플 +10% 확대, 삼성 -10% 축소"). 손절가/익절가 산출하여 TradingView 차트에 가로선 렌더링.

## Acceptance criteria
- [x] 종목별 비중 조절 텍스트 어드바이스 정상 생성
- [x] 손절가(Stop-Loss) 및 익절가(Take-Profit) 수치 산출
- [x] TradingView 차트 내 손절/익절 Target Line 오버레이 시각화

## Answer
FastAPI `/api/rebalance` 및 `ChartModal.tsx` 내 `createPriceLine` 손절가/익절가 타겟 오버레이 완벽 구현.


## Blocked by
- 04-ml-prediction-ensemble.md
