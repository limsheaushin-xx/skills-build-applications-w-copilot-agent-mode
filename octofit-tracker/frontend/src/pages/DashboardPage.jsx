import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { StatCard, ActivityCard } from '../components/Card';
import { LoadingSpinner, ErrorMessage } from '../components/Utils';

export function DashboardPage() {
  const [stats, setStats] = useState({
    totalActivities: 0,
    totalMinutes: 0,
    totalDistance: 0,
    totalUsers: 0,
    totalTeams: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setIsLoading(true);
      setError('');

      const [activitiesResponse, usersResponse, teamsResponse] = await Promise.all([
        api.getActivities(),
        api.getUsers(),
        api.getTeams(),
      ]);

      const activities = activitiesResponse?.data || [];
      const users = usersResponse?.data || [];
      const teams = teamsResponse?.data || [];

      const totalMinutes = activities.reduce((sum, a) => sum + a.durationMinutes, 0);
      const totalDistance = activities.reduce((sum, a) => sum + (a.distanceKm || 0), 0);

      setStats({
        totalActivities: activities.length,
        totalMinutes,
        totalDistance,
        totalUsers: users.length,
        totalTeams: teams.length,
      });

      setRecentActivities(activities.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Failed to load dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <LoadingSpinner message="Loading dashboard..." />;

  return (
    <div className="container py-4">
      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError('')} />
        </div>
      )}

      <div className="mb-4">
        <h1 className="display-5 fw-bold mb-2">🏃 OctoFit Tracker</h1>
        <p className="text-muted lead">Stay active, build healthy habits, and compete with your team</p>
      </div>

      <div className="row g-3 mb-5">
        <div className="col-md-6 col-lg-3">
          <StatCard label="Total Activities" value={stats.totalActivities} color="primary" />
        </div>
        <div className="col-md-6 col-lg-3">
          <StatCard label="Total Minutes" value={stats.totalMinutes.toLocaleString()} color="success" />
        </div>
        <div className="col-md-6 col-lg-3">
          <StatCard label="Total Distance" value={`${stats.totalDistance.toFixed(1)} km`} color="info" />
        </div>
        <div className="col-md-6 col-lg-3">
          <StatCard label="Active Users" value={stats.totalUsers} color="warning" />
        </div>
      </div>

      <div className="row">
        <div className="col-lg-8">
          <div className="mb-4">
            <h3 className="mb-3">📋 Recent Activities</h3>
            {recentActivities.length === 0 ? (
              <div className="alert alert-info">
                No activities logged yet. Start tracking your workouts!
              </div>
            ) : (
              recentActivities.map((activity) => (
                <ActivityCard key={activity._id} activity={activity} />
              ))
            )}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <h5 className="card-title mb-3">🏆 Quick Stats</h5>
              <div className="list-group list-group-flush">
                <div className="list-group-item px-0 py-2 d-flex justify-content-between">
                  <span className="text-muted">Teams</span>
                  <strong>{stats.totalTeams}</strong>
                </div>
                <div className="list-group-item px-0 py-2 d-flex justify-content-between">
                  <span className="text-muted">Avg. Duration</span>
                  <strong>
                    {stats.totalActivities > 0
                      ? (stats.totalMinutes / stats.totalActivities).toFixed(1)
                      : 0}{' '}
                    min
                  </strong>
                </div>
                <div className="list-group-item px-0 py-2 d-flex justify-content-between">
                  <span className="text-muted">Avg. Distance</span>
                  <strong>
                    {stats.totalActivities > 0
                      ? (stats.totalDistance / stats.totalActivities).toFixed(2)
                      : 0}{' '}
                    km
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">💡 Tips</h5>
              <div className="small text-muted">
                <p>✅ Log your activities regularly to improve your ranking on the leaderboard.</p>
                <p>✅ Join a team and collaborate with others to achieve higher scores.</p>
                <p>✅ Check workout suggestions tailored to your fitness level.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
