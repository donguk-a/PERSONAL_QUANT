Status: resolved

## Parent
PRD.md

## What to build
실시간 온디맨드 머신러닝(LightGBM) 예측 및 5:5 퀀트 앙상블 엔진 구동.
종목 인식 즉시 3~5년치 일봉/매크로 데이터 바탕으로 LightGBM 초고속 학습. 1~4주 상승 확률 및 정통 퀀트 팩터 5:5 결합 스코어 계산. 매수/보유/매도 시그널 배지 대시보드 표시.

## Acceptance criteria
- [x] `/api/analyze` 호출 시 종목별 온디맨드 LightGBM 학습 및 확률 출력
- [x] 5:5 앙상블 종합 퀀트 점수 정상 산출
- [x] 웹 UI 종목 카드에 Strong Buy / Hold / Sell 시그널 배지 표시

## Answer
FastAPI `/api/analyze` 구현 및 React UI에 실시간 5:5 앙상블 시그널 배지 렌더링 완료.


## Blocked by
- 03-multi-factor-ingestion-charts.md
