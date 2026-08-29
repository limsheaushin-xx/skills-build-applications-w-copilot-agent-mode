import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../components/Utils';

export function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [filter, setFilter] = useState('users');

  useEffect(() => {
    loadLeaderboard();
  }, []);

  useEffect(() => {
    const userLeaderboard = (leaderboard.users || []).slice(0, 20);
    const teamLeaderboard = (leaderboard.teams || []).slice(0, 20);

    if (filter === 'users') {
      setFilteredData(userLeaderboard);
    } else {
      setFilteredData(teamLeaderboard);
    }
  }, [leaderboard, filter]);

  const loadLeaderboard = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await api.getLeaderboard();
      setLeaderboard(response?.data || { users: [], teams: [] });
    } catch (err) {
      setError(err.message || 'Failed to load leaderboard');
      setLeaderboard({ users: [], teams: [] });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <LoadingSpinner message="Loading leaderboard..." />;

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h2>🏆 Leaderboard</h2>
        <p className="text-muted">Compete and climb the ranks</p>
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError('')} />}

      <div className="mb-4">
        <div className="btn-group" role="group">
          <input
            type="radio"
            className="btn-check"
            name="leaderboard-filter"
            id="filter-users"
            value="users"
            checked={filter === 'users'}
            onChange={(e) => setFilter(e.target.value)}
          />
          <label className="btn btn-outline-primary" htmlFor="filter-users">
            👤 Users
          </label>

          <input
            type="radio"
            className="btn-check"
            name="leaderboard-filter"
            id="filter-teams"
            value="teams"
            checked={filter === 'teams'}
            onChange={(e) => setFilter(e.target.value)}
          />
          <label className="btn btn-outline-primary" htmlFor="filter-teams">
            👥 Teams
          </label>
        </div>
      </div>

      {filteredData.length === 0 ? (
        <EmptyState
          icon="📭"
          title="No rankings yet"
          message={filter === 'users' ? 'Log activities to appear on the leaderboard' : 'Create a team to compete'}
        />
      ) : (
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="list-group shadow-sm">
              {filteredData.map((entry, index) => (
                <div
                  key={entry._id || index}
                  className={`list-group-item ${index === 0 ? 'bg-warning bg-opacity-10' : ''} ${
                    index === 1 ? 'bg-secondary bg-opacity-10' : ''
                  } ${index === 2 ? 'bg-danger bg-opacity-10' : ''}`}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className={`badge rounded-circle fw-bold text-white ${
                          index === 0
                            ? 'bg-warning'
                            : index === 1
                            ? 'bg-secondary'
                            : index === 2
                            ? 'bg-danger'
                            : 'bg-primary'
                        }`}
                        style={{ width: '2.5rem', height: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <h6 className="mb-1">
                          {index === 0 && '🥇 '}
                          {index === 1 && '🥈 '}
                          {index === 2 && '🥉 '}
                          {entry.name || entry.teamName}
                        </h6>
                        {entry.email && <small className="text-muted">{entry.email}</small>}
                      </div>
                    </div>
                    <div className="text-end">
                      <div className="fs-5 fw-bold text-success">{entry.score} pts</div>
                      <small className="text-muted">
                        {entry.member_count && `${entry.member_count} members`}
                      </small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
