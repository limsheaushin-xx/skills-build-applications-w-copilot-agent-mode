import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { ActivityCard } from '../components/Card';
import { ActivityForm } from '../components/Forms';
import { LoadingSpinner, ErrorMessage, SuccessMessage, EmptyState, Modal } from '../components/Utils';

export function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState('');

  useEffect(() => {
    loadActivitiesAndUsers();
  }, []);

  const loadActivitiesAndUsers = async () => {
    try {
      setIsLoading(true);
      setError('');
      const [activitiesResponse, usersResponse] = await Promise.all([
        api.getActivities(),
        api.getUsers(),
      ]);
      setActivities(activitiesResponse?.data || []);
      const usersList = usersResponse?.data || [];
      setUsers(usersList);
      if (usersList.length > 0) {
        setSelectedUser(usersList[0]._id);
      }
    } catch (err) {
      setError(err.message || 'Failed to load activities');
      setActivities([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogActivity = async (activityData) => {
    try {
      setFormLoading(true);
      setError('');
      const response = await api.logActivity(activityData);
      setActivities([response.data, ...activities]);
      setShowModal(false);
      setSuccess('Activity logged successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to log activity');
    } finally {
      setFormLoading(false);
    }
  };

  if (isLoading) return <LoadingSpinner message="Loading activities..." />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🏃 Activities</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
          disabled={!selectedUser}
        >
          + Log Activity
        </button>
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError('')} />}
      {success && <SuccessMessage message={success} onClose={() => setSuccess('')} />}

      {users.length === 0 ? (
        <EmptyState
          icon="👤"
          title="No users available"
          message="Create a user first to log activities"
        />
      ) : (
        <>
          <div className="mb-4 p-3 bg-light rounded">
            <label className="form-label">Select User</label>
            <select
              className="form-select"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>

          {activities.length === 0 ? (
            <EmptyState
              icon="📭"
              title="No activities logged"
              message="Start tracking your workouts by logging an activity"
              action={{ label: 'Log Activity', onClick: () => setShowModal(true) }}
            />
          ) : (
            <div className="row">
              <div className="col-lg-8">
                {activities.map((activity) => (
                  <ActivityCard key={activity._id} activity={activity} />
                ))}
              </div>
              <div className="col-lg-4">
                <div className="card shadow-sm sticky-top">
                  <div className="card-body">
                    <h5 className="card-title mb-3">Activity Summary</h5>
                    <div className="row g-3 text-center">
                      <div className="col-6">
                        <small className="text-muted d-block">Total Activities</small>
                        <span className="fs-5 fw-semibold">{activities.length}</span>
                      </div>
                      <div className="col-6">
                        <small className="text-muted d-block">Total Minutes</small>
                        <span className="fs-5 fw-semibold">
                          {activities.reduce((sum, a) => sum + a.durationMinutes, 0)}
                        </span>
                      </div>
                      <div className="col-6">
                        <small className="text-muted d-block">Total Distance</small>
                        <span className="fs-5 fw-semibold">
                          {activities
                            .reduce((sum, a) => sum + (a.distanceKm || 0), 0)
                            .toFixed(1)}
                          {' '}km
                        </span>
                      </div>
                      <div className="col-6">
                        <small className="text-muted d-block">Total Points</small>
                        <span className="fs-5 fw-semibold text-success">
                          {activities.reduce((sum, a) => sum + (a.points || 0), 0)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={showModal}
        title="Log New Activity"
        onClose={() => setShowModal(false)}
        size="md"
      >
        {selectedUser && (
          <ActivityForm
            userId={selectedUser}
            onSubmit={handleLogActivity}
            isLoading={formLoading}
          />
        )}
      </Modal>
    </div>
  );
}
