import { StatsGrid } from './features/dashboard/components/StatsGrid';

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <h1 className="app-title">Metrics Dashboard</h1>
        <p className="app-subtitle">
          Spec-driven demo · React + Redux Toolkit + NodeJS API
        </p>
      </header>

      <main>
        <StatsGrid />
      </main>
    </div>
  );
}

export default App;