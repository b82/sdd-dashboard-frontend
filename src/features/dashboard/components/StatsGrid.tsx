import { useGetStatsQuery } from '../api/dashboardApi';
import { StatCard } from './StatCard';
import './StatsGrid.css';

export function StatsGrid() {
  const { data, isLoading, isError, refetch } = useGetStatsQuery();

  if (isLoading) {
    return (
      <section className="stats-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="stat-card stat-card--skeleton" />
        ))}
      </section>
    );
  }

  if (isError || !data) {
    return (
      <section className="stats-grid stats-grid--error">
        <p>Unable to load stats.</p>
        <button type="button" onClick={() => refetch()}>
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="stats-grid">
      {data.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  );
}