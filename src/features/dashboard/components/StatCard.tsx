import type { DashboardStat } from '../types';
import './StatCard.css'; // oppure CSS module

interface StatCardProps {
  stat: DashboardStat;
}

export function StatCard({ stat }: StatCardProps) {
  const { label, value, unit, trend, change } = stat;

  const trendSymbol =
    trend === 'up' ? '▲' : trend === 'down' ? '▼' : '▬';

  const changeLabel = `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;

  return (
    <article className={`stat-card stat-card--${trend}`} aria-label={label}>
      <header className="stat-card__header">
        <h2 className="stat-card__title">{label}</h2>
      </header>
      <div className="stat-card__value-row">
        <span className="stat-card__value">
          {unit === '€' ? '€' : ''}
          {value.toLocaleString()}
          {unit && unit !== '€' ? ` ${unit}` : ''}
        </span>
      </div>
      <footer className="stat-card__footer">
        <span className="stat-card__trend">
          <span aria-hidden="true">{trendSymbol}</span>
          <span className="sr-only">Trend {trend}</span>
        </span>
        <span className="stat-card__change">{changeLabel}</span>
      </footer>
    </article>
  );
}