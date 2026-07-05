Status: resolved

## Parent
PRD.md

## What to build
HTS/MTS 계좌 캡처 이미지 드래그 앤 드롭 업로드 및 AI OCR 파이프라인.
웹 대시보드 UI에 드래그 앤 드롭 업로드 영역 추가. FastAPI `/api/ocr/parse` 엔드포인트에서 이미지 입력받아 종목명, 티커, 수량, 평단가 자동 인식 후 `portfolio.json` 자동 갱신.

## Acceptance criteria
- [x] 대시보드 UI 드래그 앤 드롭 이미지 업로드 기능 정상 작동
- [x] OCR API가 이미지 파싱하여 정확한 종목 티커 및 수량 추출
- [x] 인식 완료 후 웹 대시보드 포트폴리오 리스트 자동 리로드

## Answer
FastAPI `/api/ocr/parse` 엔드포인트 및 React 드래그앤드롭 파일 업로더 완벽 연동.


## Blocked by
- 01-portfolio-dashboard-shell.md
