export function StatCard({ label, value, color = 'primary' }) {
  return (
    <div className={`border rounded p-3 h-100 bg-light text-center`}>
      <div className="text-muted small text-uppercase fw-semibold">{label}</div>
      <div className={`fs-2 fw-bold text-${color}`}>{value}</div>
    </div>
  );
}

export function ActivityCard({ activity }) {
  const activityIcons = {
    running: '🏃',
    walking: '🚶',
    cycling: '🚴',
    strength: '💪',
    other: '⚽',
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="card-title mb-2">
              <span className="me-2">{activityIcons[activity.type] || '🏃'}</span>
              {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
            </h5>
            <p className="card-text text-muted mb-2">{activity.notes || 'No notes'}</p>
          </div>
          <small className="text-muted">{new Date(activity.date).toLocaleDateString()}</small>
        </div>
        <div className="row g-3">
          <div className="col-6">
            <small className="text-muted d-block">Duration</small>
            <span className="fw-semibold">{activity.durationMinutes} min</span>
          </div>
          <div className="col-6">
            <small className="text-muted d-block">Distance</small>
            <span className="fw-semibold">{activity.distanceKm || '—'} km</span>
          </div>
          <div className="col-6">
            <small className="text-muted d-block">Calories</small>
            <span className="fw-semibold">{activity.caloriesBurned || '—'}</span>
          </div>
          <div className="col-6">
            <small className="text-muted d-block">Points</small>
            <span className="fw-semibold text-success">{activity.points || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeamCard({ team }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-2">👥 {team.name}</h5>
        <div className="row g-3 text-center">
          <div className="col-6">
            <small className="text-muted d-block">Members</small>
            <span className="fw-semibold">{team.members?.length || 0}</span>
          </div>
          <div className="col-6">
            <small className="text-muted d-block">Points</small>
            <span className="fw-semibold text-success">{team.points || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UserCard({ user, rank }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="card-title mb-1">{user.name}</h5>
            <p className="card-text text-muted mb-0 small">{user.email}</p>
            <small className="text-muted">Level {user.level}</small>
          </div>
          {rank && <span className="badge bg-primary rounded-circle" style={{ fontSize: '0.9em', padding: '0.5em 0.7em' }}>#{rank}</span>}
        </div>
      </div>
    </div>
  );
}

export function WorkoutCard({ workout }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-2">🏋️ {workout.title}</h5>
        <p className="card-text text-muted mb-2">{workout.description}</p>
        <div className="d-flex gap-2">
          <span className="badge bg-info">{workout.category}</span>
          <span className={`badge bg-${workout.difficulty === 'easy' ? 'success' : workout.difficulty === 'medium' ? 'warning' : 'danger'}`}>
            {workout.difficulty}
          </span>
        </div>
      </div>
    </div>
  );
}
