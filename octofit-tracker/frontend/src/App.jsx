import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { UsersPage } from './pages/UsersPage';
import { TeamsPage } from './pages/TeamsPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { WorkoutsPage } from './pages/WorkoutsPage';

const navigation = [
  { path: '/', label: '📊 Dashboard' },
  { path: '/users', label: '👤 Users' },
  { path: '/teams', label: '👥 Teams' },
  { path: '/activities', label: '🏃 Activities' },
  { path: '/leaderboard', label: '🏆 Leaderboard' },
  { path: '/workouts', label: '💪 Workouts' },
];

function App() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold fs-5" to="/">
            🐙 OctoFit
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                  to={item.path}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="min-vh-100 bg-light">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/workouts" element={<WorkoutsPage />} />
        </Routes>
      </main>

      <footer className="bg-dark text-light py-4 mt-5">
        <div className="container text-center">
          <p className="mb-0">🏃 OctoFit Tracker © 2024 • Stay Active, Build Habits</p>
        </div>
      </footer>
    </>
  );
}

export default App;
