import { useMemo, useState } from 'react';
import { calculateByteMetrics } from '../services/codecService';

interface MetricCardProps {
  label: string;
  value: number;
  unit: string;
}

const MetricCard = ({ label, value, unit }: MetricCardProps) => (
  <article className="metric-card">
    <span>{label}</span>
    <strong>{value.toLocaleString('ja-JP')}</strong>
    <small>{unit}</small>
  </article>
);

export const CharacterCountTab = () => {
  const [input, setInput] = useState('');
  const metrics = useMemo(() => calculateByteMetrics(input), [input]);

  return (
    <section className="tool-panel" aria-labelledby="count-title">
      <div className="tool-panel__header">
        <div>
          <h2 id="count-title">文字数チェック</h2>
          <p>文字数と主要な文字コードのバイト数をリアルタイムに確認できます。</p>
        </div>
      </div>

      <label className="field field--stacked">
        <span className="field__label">チェックする文字列</span>
        <textarea
          className="textarea"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="文字数やバイト数を確認したい文字列を入力"
          rows={8}
        />
      </label>

      <div className="metric-grid" aria-live="polite">
        <MetricCard label="半角全角を区別しない文字数" value={metrics.characters} unit="文字" />
        <MetricCard label="UTF-8" value={metrics.utf8Bytes} unit="bytes" />
        <MetricCard label="UTF-16" value={metrics.utf16Bytes} unit="bytes" />
        <MetricCard label="Shift-JIS" value={metrics.shiftJisBytes} unit="bytes" />
      </div>
    </section>
  );
};
