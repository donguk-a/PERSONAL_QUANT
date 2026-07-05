# Personal AI Quant Advisor PRD

## Problem Statement
개인 투자자가 미국 주식 및 한국 주식에 투자할 때, 방대한 시장 데이터와 복잡한 거시경제 지표를 일일이 분석하여 객관적인 매매 판단을 내리는 것은 시간과 리소스 측면에서 매우 어렵다. 
또한 기존의 상용 퀀트 플랫폼이나 API는 유료 구독 비용이 부담스럽거나, 전체 종목을 대상으로 무거운 스크래핑 및 백테스트를 수행해야 하므로 개인용 로컬 환경에서 가볍게 운영하기에는 높은 진입 장벽이 존재한다.
특히, 사용자 본인이 보유하고 있는 계좌(MTS/HTS)의 포트폴리오를 빠르게 반영하여 "내 주식들에 특화된 맞춤형 분석 및 리밸런싱 가이드"를 즉각적으로 얻을 수 있는 심플하고 강력한 0원 비용의 AI 퀀트 도구가 부재하다.

## Solution
**Personal AI Quant Advisor**는 100% 무료 오픈소스 데이터(Yahoo Finance, pykrx, FRED API 등)와 로컬 AI 기술을 결합하여 0원 비용으로 구동되는 개인용 웹 대시보드 애플리케이션이다.
사용자가 번거로운 API 인증이나 수기 입력 없이 HTS/MTS 계좌 스크린샷 이미지를 웹 UI에 드래그 앤 드롭하면, 멀티모달 AI OCR 엔진이 보유 종목(티커, 수량, 평단가)을 즉시 인식한다.
이후 시스템은 **"현재 보유 중인 종목과 밀접 섹터"로 분석 범위를 집중 압축**하고, 실시간 온디맨드(On-Demand)로 최근 3~5년치 금융 데이터를 수집하여 LightGBM/XGBoost 머신러닝 모델을 초고속으로 학습시킨다.
최종적으로 순수 ML 예측 확률(향후 1~4주 상승/하락 확률)과 정통 퀀트 팩터(PER, PBR, RSI, 모멘텀)를 5:5 앙상블한 종합 점수를 바탕으로, 제도권 트레이딩 데스크급 모던 웹 UI에서 구체적인 매매 시그널과 포트폴리오 리밸런싱 가이드(예: 애플 +10% 추가 매수, 손절가/익절가 라인 제시)를 제공한다.

## User Stories

1. As an individual investor, I want to upload account screenshots from my MTS/HTS app (Kiwoom, Korea Investment, Upbit, Toss, etc.) via simple drag-and-drop, so that I can input my portfolio without typing ticker codes or dealing with broker API certificates.
2. As an individual investor, I want the system's AI OCR to automatically extract ticker names, holding quantities, average purchase prices, and current returns from my screenshots, so that my portfolio state is instantly registered for analysis.
3. As a user, I want to manually edit or add/remove holding stocks via a clean web UI or a local YAML/CSV configuration file, so that I can easily tweak my portfolio or test hypothetical stock additions.
4. As a quant trader, I want the data collector to fetch historical daily price and volume data for my held US and KR equities using only free sources (`yfinance` and `pykrx`), so that I incur zero API subscription costs.
5. As a macro-aware investor, I want the system to ingest key macro indicators (USD/KRW exchange rate, FRED interest rates, gold prices) automatically, so that my stock predictions reflect broader economic regimes.
6. As a quant developer, I want the feature engineering module to calculate technical indicators (MA, RSI, MACD, Bollinger Bands, 52-week high/low relative position) on the fly, so that the ML model has rich momentum and volatility features.
7. As a fundamental investor, I want the data pipeline to pull valuation metrics (PER, PBR, ROE, operating income growth) from free financial disclosure sources, so that quality and value factors are incorporated into the scoring.
8. As an AI-driven trader, I want the backend to trigger real-time on-demand training of a LightGBM/XGBoost model restricted to my held universe and peers, so that I get fresh, tailored 1-to-4 week price trend predictions within seconds.
9. As a risk-conscious investor, I want the prediction engine to ensemble pure ML probability outputs with traditional quant factor rules at a 5:5 ratio, so that overfitting is prevented and prediction stability is maximized.
10. As a web dashboard user, I want to see a premium, dark-mode, glassmorphic trading interface with smooth micro-animations when I open the app, so that the user experience feels like a state-of-the-art institutional trading desk.
11. As a visual investor, I want to view responsive interactive charts (TradingView Lightweight Charts style) displaying historical price action, ML prediction confidence bands, and signal overlays, so that I can visually verify the AI's market thesis.
12. As a portfolio manager, I want to receive clear, actionable trading signals (Strong Buy, Hold, Reduce, Sell) for each of my held stocks, so that I know exactly which positions to modify.
13. As an active trader, I want specific rebalancing weight recommendations (e.g., "Increase Apple by +10%, Reduce Samsung Electronics by -10%"), so that I can optimize my Sharpe ratio and defend against portfolio drawdowns.
14. As a disciplined trader, I want calculated Stop-Loss and Take-Profit target price lines rendered directly on my stock charts, so that I can execute my trades with predefined risk management boundaries.
15. As a privacy-conscious user, I want all screenshot OCR processing, ML training, and data storage to run locally on my machine, so that my sensitive financial account data is never leaked to external cloud servers.

## Implementation Decisions

- **Architecture & Framework Stack**:
  - **Frontend**: Next.js (React) + Vanilla CSS / Tailwind CSS for premium styling, dark mode, glassmorphism, and responsive drag-and-drop zones.
  - **Charting**: TradingView Lightweight Charts (or Recharts) for rendering financial time series, prediction bands, and stop-loss/take-profit horizontal overlays.
  - **Backend**: Python FastAPI asynchronously communicating with the Next.js frontend, providing REST/WebSocket endpoints for OCR processing, data fetching, on-demand ML training, and rebalancing calculation.
- **AI OCR Module**:
  - Integrate Gemini Vision Multimodal API (or local OCR library fallback) to parse screenshots into standardized JSON structures containing stock tickers, market type (US/KR), quantity, and average purchase price.
- **Data Ingestion Layer**:
  - `yfinance` wrapper for US equities and global ETFs.
  - `pykrx` and OpenDART integration for Korean equities and fundamental metrics.
  - `pandas_datareader` / FRED API for macro variables (exchange rates, interest rates).
  - Built-in caching mechanism (local SQLite or Parquet files) to store fetched daily series and prevent hitting free API rate limits during repeated backtests.
- **On-Demand ML Engine**:
  - Use `LightGBM` (with `XGBoost` fallback) optimized for fast tabular data training.
  - Dynamic Feature Engineering: Calculate technical indicators (RSI 14, MACD, Bollinger Bands, Moving Average divergence, volume momentum) and macro correlations dynamically for the target stock universe upon request.
  - Ensemble Scoring Formula: `Final_Score = (ML_Upward_Probability * 0.5) + (Normalized_Quant_Factor_Score * 0.5)`.
- **Rebalancing & Action Advisor**:
  - Generate heuristic and risk-parity based target weights comparing current portfolio allocation vs. optimal Kelly-fraction or Mean-Variance allocation derived from ML expected returns and historical variance.

## Testing Decisions

- **Testing Seams & Boundaries (Highest Seams Preferred)**:
  1. **OCR Ingestion Seam (`/api/ocr/parse`)**: Test external behavior by feeding sample screenshot image files (or mocked OCR text payloads) and asserting that the resulting portfolio JSON contains valid ticker symbols and numeric quantities without testing internal computer vision layers.
  2. **Data Pipeline & Feature Seam (`DataEngine.fetch_and_prepare`)**: Test by passing a mock list of tickers and date intervals; assert that a clean, non-null tabular feature DataFrame containing both technical indicators and macro variables is returned.
  3. **ML Prediction Seam (`MLAdvisor.predict_portfolio`)**: Test by feeding a sample feature DataFrame; assert that output probabilities are bounded between 0.0 and 1.0, and that ensemble scores correctly sum the weighted components.
  4. **Rebalancing Guidance Seam (`AdvisorService.get_recommendations`)**: Test by providing a mock portfolio state and prediction scores; assert that actionable text instructions ("Increase/Reduce") and valid Stop-Loss < Current Price < Take-Profit boundaries are generated.
- **Testing Standards**:
  - Unit and integration tests written in Python using `pytest`.
  - Zero external network dependency during CI/automated testing by mocking `yfinance` and `pykrx` API responses using recorded JSON fixtures (VCR.py pattern).

## Out of Scope

- Direct automated order execution via brokerage trading APIs (e.g., auto-submitting buy/sell orders directly to Kiwoom or Binance servers). The system is an advisory and decision-support dashboard only.
- Real-time tick-by-tick or sub-second high-frequency trading (HFT) analysis. The model is designed for daily close, swing, and weekly/monthly portfolio rebalancing horizons.
- Multi-user SaaS cloud hosting, user authentication/login systems, and paid database infrastructures. This project is built specifically for local personal use.

## Further Notes

- **Git & Repository Initialization**: The project repository is linked to the user's remote origin at `https://github.com/donguk-a/PERSONAL_QUANT.git` under the `main` branch.
- **Future Enhancements**: Integration of local LLMs (e.g., Ollama / Llama 3) to generate natural language daily briefing reports summarizing the quantitative scores into readable morning newsletters.
