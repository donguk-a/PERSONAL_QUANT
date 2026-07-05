Status: resolved

## Parent
PRD.md

## What to build
포트폴리오 기본 설정 및 실시간 시세 연동 대시보드 셸 구축.
로컬 설정 파일(`portfolio.yaml` 또는 JSON)에서 보유 종목(티커, 수량, 매입가)을 읽어오는 Python FastAPI 백엔드 API 구현. `yfinance` 및 `pykrx` 무료 API 연동하여 실시간 주가 및 손익 계산.
Next.js 다크모드 프리미엄 웹 대시보드 UI 구축하여 포트폴리오 리스트 및 실시간 평가금액 렌더링.

## Acceptance criteria
- [x] `portfolio.json` 파일에 샘플 종목(AAPL, 005930.KS) 파싱 정상 작동
- [x] FastAPI `/api/portfolio` 엔드포인트에서 실시간 주가 및 손익 JSON 응답
- [x] Next.js 대시보드 웹페이지에서 포트폴리오 카드 및 총 자산 UI 다크모드 표시

## Answer
FastAPI `backend/main.py`, `portfolio.json`, Vite React TS `frontend/` 완벽 구현 및 빌드 검증 완료.

## Blocked by
None - can start immediately
