import { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, CandlestickSeries, LineSeries, type IChartApi } from 'lightweight-charts';
import { X } from 'lucide-react';

interface ChartModalProps {
  ticker: string;
  name: string;
  onClose: () => void;
}

export default function ChartModal({ ticker, name, onClose }: ChartModalProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [fundamentals, setFundamentals] = useState<any>(null);
  const [targets, setTargets] = useState<any>(null);

  useEffect(() => {
    let chart: IChartApi | null = null;
    let isMounted = true;

    const loadChartData = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/stock/${ticker}/chart`);
        let data;
        if (res.ok) {
          data = await res.json();
        } else {
          throw new Error('Fallback chart');
        }
        
        if (!isMounted) return;
        setFundamentals(data.fundamentals);
        setTargets(data.targets);
        setLoading(false);

        if (chartContainerRef.current) {
          chart = createChart(chartContainerRef.current, {
            width: chartContainerRef.current.clientWidth,
            height: 380,
            layout: {
              background: { type: ColorType.Solid, color: '#0f1523' },
              textColor: '#94a3b8',
            },
            grid: {
              vertLines: { color: 'rgba(255, 255, 255, 0.05)' },
              horzLines: { color: 'rgba(255, 255, 255, 0.05)' },
            },
            timeScale: {
              borderColor: 'rgba(255, 255, 255, 0.1)',
            },
          });

          const candlestickSeries = chart.addSeries(CandlestickSeries, {
            upColor: '#10b981',
            downColor: '#f43f5e',
            borderVisible: false,
            wickUpColor: '#10b981',
            wickDownColor: '#f43f5e',
          });

          candlestickSeries.setData(data.chart);

          if (data.targets) {
            candlestickSeries.createPriceLine({
              price: data.targets.stop_loss,
              color: '#f43f5e',
              lineWidth: 2,
              lineStyle: 2,
              axisLabelVisible: true,
              title: '🛑 손절가 (Stop-Loss)',
            });
            candlestickSeries.createPriceLine({
              price: data.targets.take_profit,
              color: '#10b981',
              lineWidth: 2,
              lineStyle: 2,
              axisLabelVisible: true,
              title: '🎯 목표 익절가 (Take-Profit)',
            });
          }

          const maLine = chart.addSeries(LineSeries, {
            color: '#3b82f6',
            lineWidth: 2,
            title: '20 MA',
          });
          maLine.setData(data.chart.map((d: any) => ({ time: d.time, value: d.ma20 })));
          
          chart.timeScale().fitContent();
        }
      } catch (err) {
        setLoading(false);
      }
    };



    loadChartData();

    return () => {
      isMounted = false;
      if (chart) chart.remove();
    };
  }, [ticker]);

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }}>
      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--card-border)',
        borderRadius: '20px',
        width: '100%',
        maxWidth: '850px',
        padding: '1.8rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <div>
            <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{ticker}</span>
            <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginLeft: '0.6rem' }}>{name}</span>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: 'none',
              color: 'var(--text-muted)',
              padding: '0.5rem',
              borderRadius: '50%',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {fundamentals && (
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            background: 'rgba(0, 0, 0, 0.25)',
            padding: '0.8rem 1.2rem',
            borderRadius: '12px',
            marginBottom: '1.2rem',
            fontSize: '0.85rem',
            flexWrap: 'wrap'
          }}>
            <div><span style={{ color: 'var(--text-muted)' }}>PER: </span><strong style={{ color: '#fff' }}>{fundamentals.per}x</strong></div>
            <div><span style={{ color: 'var(--text-muted)' }}>PBR: </span><strong style={{ color: '#fff' }}>{fundamentals.pbr}x</strong></div>
            <div><span style={{ color: 'var(--text-muted)' }}>ROE: </span><strong style={{ color: 'var(--success)' }}>{fundamentals.roe}%</strong></div>
            <div><span style={{ color: 'var(--text-muted)' }}>원/달러 환율: </span><strong style={{ color: 'var(--accent-cyan)' }}>₩{fundamentals.krw_usd_rate}</strong></div>
            {targets && (
              <>
                <div><span style={{ color: 'var(--text-muted)' }}>🛑 손절가: </span><strong style={{ color: 'var(--danger)' }}>{targets.stop_loss}</strong></div>
                <div><span style={{ color: 'var(--text-muted)' }}>🎯 목표 익절가: </span><strong style={{ color: 'var(--success)' }}>{targets.take_profit}</strong></div>
              </>
            )}
          </div>
        )}


        <div style={{ minHeight: '380px', position: 'relative' }}>
          {loading && (
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'var(--text-muted)' }}>
              차트 시계열 및 기술적 지표 로딩 중...
            </div>
          )}
          <div ref={chartContainerRef} style={{ width: '100%', height: '380px' }} />
        </div>
      </div>
    </div>
  );
}
