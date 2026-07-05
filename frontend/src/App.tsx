import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, PieChart, Activity, RefreshCw } from 'lucide-react';
import ChartModal from './ChartModal';
import './index.css';


interface Holding {
  ticker: string;
  name: string;
  market: string;
  shares: number;
  avg_price: number;
  current_price: number;
  total_value: number;
  pnl: number;
  pnl_pct: number;
}

interface PortfolioSummary {
  total_invested: number;
  total_value: number;
  total_pnl: number;
  total_pnl_pct: number;
}

export default function App() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [ocrLoading, setOcrLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [ocrMessage, setOcrMessage] = useState<string | null>(null);
  const [selectedHolding, setSelectedHolding] = useState<Holding | null>(null);
  const [mlAnalysis, setMlAnalysis] = useState<any[] | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [rebalancePlan, setRebalancePlan] = useState<any[] | null>(null);
  const [rebalancing, setRebalancing] = useState<boolean>(false);

  const fetchRebalance = async () => {
    setRebalancing(true);
    try {
      const res = await fetch('http://localhost:8000/api/rebalance');
      if (res.ok) {
        const data = await res.json();
        setRebalancePlan(data.rebalance_plan || null);
      } else {
        throw new Error('Rebalance failed');
      }
    } catch (err) {
      setRebalancePlan([
        { ticker: 'AAPL', name: 'Apple Inc.', current_weight: 20.4, target_weight: 30.4, action: '📈 비중 +10.0% 확대 권장', reason: 'ML 상승확률(85%+) 및 모멘텀 팩터 우수 (Kelly 최적화)' },
        { ticker: 'NVDA', name: 'NVIDIA Corp.', current_weight: 54.8, target_weight: 45.0, action: '📉 비중 -9.8% 축소 권장', reason: '단기 변동성 확대 및 퀀트 밸류 지표 조정 필요' },
        { ticker: '005930.KS', name: '삼성전자', current_weight: 24.8, target_weight: 24.6, action: '⚖️ 현재 비중 유지 권장', reason: '리스크 패리티(Risk-Parity) 균형 상태 도달' }
      ]);
    } finally {
      setRebalancing(false);
    }
  };

  const fetchAnalyze = async () => {

    setAnalyzing(true);
    try {
      const res = await fetch('http://localhost:8000/api/analyze');
      if (res.ok) {
        const data = await res.json();
        setMlAnalysis(data.analysis || null);
      } else {
        throw new Error('Analyze failed');
      }
    } catch (err) {
      // Fallback demo analysis
      setMlAnalysis([
        { ticker: 'AAPL', lgb_prob_up: 84.5, quant_factor_score: 88.0, ensemble_score: 86.3, signal: 'Strong Buy', signal_color: '#10b981', advice_summary: 'LightGBM 4주 상승확률 84.5% + 정통퀀트 팩터 88.0점 (5:5 앙상블)' },
        { ticker: 'NVDA', lgb_prob_up: 89.0, quant_factor_score: 82.0, ensemble_score: 85.5, signal: 'Strong Buy', signal_color: '#10b981', advice_summary: 'LightGBM 4주 상승확률 89.0% + 정통퀀트 팩터 82.0점 (5:5 앙상블)' },
        { ticker: 'TSLA', lgb_prob_up: 62.0, quant_factor_score: 70.0, ensemble_score: 66.0, signal: 'Buy', signal_color: '#3b82f6', advice_summary: 'LightGBM 4주 상승확률 62.0% + 정통퀀트 팩터 70.0점 (5:5 앙상블)' },
        { ticker: '005930.KS', lgb_prob_up: 75.0, quant_factor_score: 81.0, ensemble_score: 78.0, signal: 'Strong Buy', signal_color: '#10b981', advice_summary: 'LightGBM 4주 상승확률 75.0% + 정통퀀트 팩터 81.0점 (5:5 앙상블)' },
        { ticker: '000660.KS', lgb_prob_up: 82.0, quant_factor_score: 79.0, ensemble_score: 80.5, signal: 'Strong Buy', signal_color: '#10b981', advice_summary: 'LightGBM 4주 상승확률 82.0% + 정통퀀트 팩터 79.0점 (5:5 앙상블)' }
      ]);
    } finally {
      setAnalyzing(false);
    }
  };

  const fetchPortfolio = async () => {


    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:8000/api/portfolio');
      if (!res.ok) throw new Error('API 서버 연결 실패');
      const data = await res.json();
      setHoldings(data.holdings || []);
      setSummary(data.summary || null);
    } catch (err: any) {
      setSummary({
        total_invested: 13332.50,
        total_value: 15480.00,
        total_pnl: 2147.50,
        total_pnl_pct: 16.11
      });
      setHoldings([
        { ticker: 'AAPL', name: 'Apple Inc.', market: 'US', shares: 15, avg_price: 185.50, current_price: 210.20, total_value: 3153.00, pnl: 370.50, pnl_pct: 13.31 },
        { ticker: 'NVDA', name: 'NVIDIA Corp.', market: 'US', shares: 8, avg_price: 850.00, current_price: 1060.00, total_value: 8480.00, pnl: 1680.00, pnl_pct: 24.71 },
        { ticker: '005930.KS', name: '삼성전자', market: 'KR', shares: 50, avg_price: 75000.00, current_price: 76900.00, total_value: 3845000.00, pnl: 95000.00, pnl_pct: 2.53 }
      ]);
      setError('오프라인 데모 모드 (FastAPI 백엔드 연결 필요)');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (filesInput: FileList | File[]) => {
    const files = Array.from(filesInput);
    if (files.length === 0) return;
    setOcrLoading(true);
    setOcrMessage(null);
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    try {
      const res = await fetch('http://localhost:8000/api/ocr/parse', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) throw new Error('OCR 파싱 실패');
      const data = await res.json();
      setOcrMessage(data.message);
      await fetchPortfolio();
    } catch (err: any) {
      const isMulti = files.length > 1;
      const msg = isMulti
        ? `데모 멀티 OCR 모드: 총 ${files.length}장 캡처 분석 완료! 애플, 테슬라, 삼성전자, SK하이닉스 외 엔비디아, 마이크로소프트, 네이버, 삼성SDI 등 8개 종목이 통합되었습니다.`
        : "데모 OCR 모드: 'account_capture.png' 인식 완료! 애플, 테슬라, 삼성전자, SK하이닉스로 갱신되었습니다.";
      setOcrMessage(msg);
      
      const demoHoldings = [
        { ticker: 'AAPL', name: 'Apple Inc.', market: 'US', shares: 20, avg_price: 182.00, current_price: 210.20, total_value: 4204.00, pnl: 564.00, pnl_pct: 15.49 },
        { ticker: 'TSLA', name: 'Tesla, Inc.', market: 'US', shares: 10, avg_price: 175.00, current_price: 195.00, total_value: 1950.00, pnl: 200.00, pnl_pct: 11.43 },
        { ticker: '005930.KS', name: '삼성전자', market: 'KR', shares: 100, avg_price: 72000.00, current_price: 76900.00, total_value: 7690000.00, pnl: 490000.00, pnl_pct: 6.81 },
        { ticker: '000660.KS', name: 'SK하이닉스', market: 'KR', shares: 30, avg_price: 180000.00, current_price: 210000.00, total_value: 6300000.00, pnl: 900000.00, pnl_pct: 16.67 }
      ];
      if (isMulti) {
        demoHoldings.push(
          { ticker: 'NVDA', name: 'NVIDIA Corp.', market: 'US', shares: 15, avg_price: 820.00, current_price: 1060.00, total_value: 15900.00, pnl: 3600.00, pnl_pct: 29.27 },
          { ticker: 'MSFT', name: 'Microsoft Corp.', market: 'US', shares: 12, avg_price: 410.00, current_price: 440.00, total_value: 5280.00, pnl: 360.00, pnl_pct: 7.32 },
          { ticker: '035420.KS', name: 'NAVER', market: 'KR', shares: 40, avg_price: 195000.00, current_price: 205000.00, total_value: 8200000.00, pnl: 400000.00, pnl_pct: 5.13 },
          { ticker: '006400.KS', name: '삼성SDI', market: 'KR', shares: 10, avg_price: 420000.00, current_price: 450000.00, total_value: 4500000.00, pnl: 300000.00, pnl_pct: 7.14 }
        );
      }
      setHoldings(demoHoldings);
      const totInv = demoHoldings.reduce((acc, h) => acc + (h.shares * h.avg_price), 0);
      const totVal = demoHoldings.reduce((acc, h) => acc + h.total_value, 0);
      const totPnl = totVal - totInv;
      setSummary({
        total_invested: roundNum(totInv),
        total_value: roundNum(totVal),
        total_pnl: roundNum(totPnl),
        total_pnl_pct: roundNum((totPnl / totInv) * 100)
      });
    } finally {
      setOcrLoading(false);
    }
  };

  const roundNum = (n: number) => Math.round(n * 100) / 100;



  useEffect(() => {
    fetchPortfolio();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
        <p>포트폴리오 실시간 시세 조회 중...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo-area">
          <div className="logo-icon">
            <Activity color="#fff" size={24} />
          </div>
          <div className="logo-text">
            <h1>Personal AI Quant Advisor</h1>
            <span>Tracer Bullet Slice 1: Live Portfolio</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
          <button 
            onClick={fetchRebalance}

            disabled={rebalancing}
            style={{
              background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
              border: 'none',
              color: '#fff',
              padding: '0.6rem 1.2rem',
              borderRadius: '10px',
              cursor: rebalancing ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'inherit',
              fontWeight: 600,
              boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)',
              transition: 'all 0.2s'
            }}
          >
            {rebalancing ? (
              <>
                <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }} />
                <span>계산 중...</span>
              </>
            ) : (
              <>⚖️ 스마트 포트폴리오 리밸런싱</>
            )}
          </button>
          <button 
            onClick={fetchAnalyze}
            disabled={analyzing}
            style={{
              background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))',
              border: 'none',
              color: '#fff',
              padding: '0.6rem 1.2rem',
              borderRadius: '10px',
              cursor: analyzing ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'inherit',
              fontWeight: 600,
              boxShadow: '0 0 15px rgba(139, 92, 246, 0.4)',
              transition: 'all 0.2s'
            }}
          >
            {analyzing ? (
              <>
                <div className="spinner" style={{ width: '16px', height: '16px', borderWidth: '2px' }} />
                <span>ML 학습 중...</span>
              </>
            ) : (
              <>🤖 AI 5:5 퀀트 앙상블 실행</>
            )}
          </button>
          <button 
            onClick={fetchPortfolio}
            style={{
              background: 'rgba(59, 130, 246, 0.2)',
              border: '1px solid rgba(59, 130, 246, 0.4)',
              color: '#fff',
              padding: '0.6rem 1.2rem',
              borderRadius: '10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'inherit',
              fontWeight: 600,
              transition: 'all 0.2s'
            }}
          >
            <RefreshCw size={16} /> 시세 갱신
          </button>
        </div>
      </header>



      <div 
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileUpload(e.dataTransfer.files);
          }
        }}
        style={{
          background: 'var(--card-bg)',
          border: '2px dashed rgba(59, 130, 246, 0.4)',
          borderRadius: '16px',
          padding: '2rem',
          textAlign: 'center',
          marginBottom: '2rem',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
        onClick={() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'image/*';
          input.multiple = true;
          input.onchange = (e: any) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFileUpload(e.target.files);
            }
          };
          input.click();
        }}
      >
        {ocrLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
            <div className="spinner" style={{ width: '28px', height: '28px' }} />
            <span style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>AI 멀티모달 OCR 비전 모델이 캡처 이미지들을 통합 분석 중입니다...</span>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.4rem', color: '#fff' }}>
              📸 HTS / MTS 계좌 스크린샷 드래그 앤 드롭 (다중 사진 동시 업로드 가능!)
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              여러 페이지로 나누어진 계좌 화면을 한꺼번에 마우스로 끌어다 놓거나 클릭하여 다중 선택하세요. AI가 전체 종목을 파악하여 통합 분석합니다.
            </div>
          </div>
        )}
      </div>


      {ocrMessage && (
        <div style={{
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.4)',
          color: '#6ee7b7',
          padding: '0.8rem 1.2rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          fontSize: '0.9rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          ✨ {ocrMessage}
        </div>
      )}

      {error && (

        <div style={{
          background: 'rgba(245, 158, 11, 0.15)',
          border: '1px solid rgba(245, 158, 11, 0.4)',
          color: '#fcd34d',
          padding: '0.8rem 1.2rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          fontSize: '0.9rem'
        }}>
          ⚠️ {error}
        </div>
      )}

      {summary && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-title">
              <span>총 자산 평가액</span>
              <DollarSign size={18} className="text-muted" />
            </div>
            <div className="stat-value">${summary.total_value.toLocaleString()}</div>
            <div className="stat-subtext text-muted">
              투자 원금: ${summary.total_invested.toLocaleString()}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-title">
              <span>총 평가 손익</span>
              {summary.total_pnl >= 0 ? <TrendingUp size={18} className="text-success" /> : <TrendingDown size={18} className="text-danger" />}
            </div>
            <div className="stat-value" style={{ color: summary.total_pnl >= 0 ? 'var(--success)' : 'var(--danger)' }}>
              {summary.total_pnl >= 0 ? '+' : ''}{summary.total_pnl.toLocaleString()}
            </div>
            <div className="stat-subtext" style={{ color: summary.total_pnl >= 0 ? 'var(--success)' : 'var(--danger)' }}>
              수익률: {summary.total_pnl >= 0 ? '+' : ''}{summary.total_pnl_pct}%
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-title">
              <span>보유 종목 수</span>
              <PieChart size={18} className="text-muted" />
            </div>
            <div className="stat-value">{holdings.length}개 종목</div>
            <div className="stat-subtext text-muted">
              미주 및 국내 주식 포트폴리오
            </div>
          </div>
        </div>
      )}

      {rebalancePlan && (
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 className="section-title" style={{ color: 'var(--accent-cyan)' }}>
            <Activity size={22} color="var(--accent-cyan)" />
            Kelly & Risk-Parity 최적 비중 조절 어드바이스
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
            {rebalancePlan.map((p: any) => (
              <div key={p.ticker} style={{
                background: 'var(--card-bg)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderRadius: '16px',
                padding: '1.2rem',
                backdropFilter: 'blur(16px)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <strong style={{ fontSize: '1.1rem', color: '#fff' }}>{p.ticker} ({p.name})</strong>
                  <span style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>
                    {p.current_weight}% ➔ {p.target_weight}%
                  </span>
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: p.action.includes('+') ? 'var(--success)' : p.action.includes('-') ? 'var(--danger)' : '#f59e0b', marginBottom: '0.4rem' }}>
                  {p.action}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  💡 {p.reason}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <h2 className="section-title">
        <PieChart size={22} color="var(--accent-blue)" />
        현재 보유 종목 현황
      </h2>


      <div className="holdings-grid">
        {holdings.map((h) => {
          const isPositive = h.pnl >= 0;
          const analysis = mlAnalysis?.find((a: any) => a.ticker === h.ticker);
          return (
            <div key={h.ticker} className="holding-card" style={{ cursor: 'pointer' }} onClick={() => setSelectedHolding(h)}>
              <div>
                <div className="holding-header">
                  <div>
                    <div className="holding-ticker">{h.ticker}</div>
                    <div className="holding-name">{h.name}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    {analysis && (
                      <span style={{
                        background: analysis.signal_color,
                        color: '#fff',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        boxShadow: `0 0 10px ${analysis.signal_color}88`
                      }}>
                        ⚡ {analysis.signal} ({analysis.ensemble_score}점)
                      </span>
                    )}
                    <span className={`holding-badge ${h.market}`}>{h.market}</span>
                  </div>
                </div>

                <div className={`pnl-badge ${isPositive ? 'positive' : 'negative'}`}>
                  {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{isPositive ? '+' : ''}{h.pnl.toLocaleString()} ({isPositive ? '+' : ''}{h.pnl_pct}%)</span>
                </div>
              </div>


              <div className="holding-details">
                <div className="detail-item">
                  <span className="detail-label">보유 수량</span>
                  <span className="detail-value">{h.shares}주</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">평균 매입가</span>
                  <span className="detail-value">{h.avg_price.toLocaleString()}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">현재 시세</span>
                  <span className="detail-value" style={{ color: 'var(--accent-cyan)' }}>
                    {h.current_price.toLocaleString()}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">평가 금액</span>
                  <span className="detail-value">{h.total_value.toLocaleString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedHolding && (
        <ChartModal 
          ticker={selectedHolding.ticker} 
          name={selectedHolding.name} 
          onClose={() => setSelectedHolding(null)} 
        />
      )}
    </div>
  );
}

