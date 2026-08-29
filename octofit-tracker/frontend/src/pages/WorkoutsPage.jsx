import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { WorkoutCard } from '../components/Card';
import { LoadingSpinner, ErrorMessage, SuccessMessage, EmptyState, Modal } from '../components/Utils';

export function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'cardio',
    difficulty: 'medium',
  });

  useEffect(() => {
    loadWorkoutsAndUsers();
  }, []);

  const loadWorkoutsAndUsers = async () => {
    try {
      setIsLoading(true);
      setError('');
      const usersResponse = await api.getUsers();
      const usersList = usersResponse?.data || [];
      setUsers(usersList);

      if (usersList.length > 0) {
        const userId = usersList[0]._id;
        setSelectedUser(userId);
        const workoutsResponse = await api.getWorkoutSuggestions(userId);
        setWorkouts(workoutsResponse?.data || []);
      }
    } catch (err) {
      setError(err.message || 'Failed to load workouts');
      setWorkouts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserChange = async (userId) => {
    setSelectedUser(userId);
    try {
      setError('');
      const response = await api.getWorkoutSuggestions(userId);
      setWorkouts(response?.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load workouts for this user');
      setWorkouts([]);
    }
  };

  const handleCreateWorkout = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setFormLoading(true);
      setError('');
      const response = await api.createWorkoutSuggestion({
        userId: selectedUser,
        ...formData,
      });
      setWorkouts([response.data, ...workouts]);
      setShowModal(false);
      setFormData({
        title: '',
        description: '',
        category: 'cardio',
        difficulty: 'medium',
      });
      setSuccess('Workout suggestion created!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to create workout suggestion');
    } finally {
      setFormLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (isLoading) return <LoadingSpinner message="Loading workouts..." />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>💪 Workout Suggestions</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
          disabled={!selectedUser}
        >
          + Create Suggestion
        </button>
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError('')} />}
      {success && <SuccessMessage message={success} onClose={() => setSuccess('')} />}

      {users.length === 0 ? (
        <EmptyState
          icon="👤"
          title="No users available"
          message="Create a user first to view personalized workout suggestions"
        />
      ) : (
        <>
          <div className="mb-4 p-3 bg-light rounded">
            <label className="form-label">Select User</label>
            <select
              className="form-select"
              value={selectedUser}
              onChange={(e) => handleUserChange(e.target.value)}
            >
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name} (Level {user.level})
                </option>
              ))}
            </select>
          </div>

          {workouts.length === 0 ? (
            <EmptyState
              icon="🏋️"
              title="No workout suggestions"
              message="Create personalized workout suggestions to get started"
              action={{ label: 'Create Suggestion', onClick: () => setShowModal(true) }}
            />
          ) : (
            <div className="row">
              {workouts.map((workout) => (
                <div key={workout._id} className="col-md-6 col-lg-4 mb-3">
                  <WorkoutCard workout={workout} />
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={showModal}
        title="Create Workout Suggestion"
        onClose={() => setShowModal(false)}
        size="md"
      >
        <form onSubmit={handleCreateWorkout}>
          <div className="mb-3">
            <label className="form-label">
              Title <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={formData.title}
              onChange={handleFormChange}
              placeholder="Morning Run"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Description <span className="text-danger">*</span>
            </label>
            <textarea
              className="form-control"
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              placeholder="A challenging 5km run with interval training"
              rows="3"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              name="category"
              value={formData.category}
              onChange={handleFormChange}
            >
              <option value="cardio">Cardio</option>
              <option value="strength">Strength</option>
              <option value="flexibility">Flexibility</option>
              <option value="sports">Sports</option>
              <option value="recovery">Recovery</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Difficulty</label>
            <select
              className="form-select"
              name="difficulty"
              value={formData.difficulty}
              onChange={handleFormChange}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={formLoading}>
            {formLoading ? 'Creating...' : 'Create Suggestion'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
