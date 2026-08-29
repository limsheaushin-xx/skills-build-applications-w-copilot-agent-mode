import { useState } from 'react';

export function ActivityForm({ onSubmit, userId, isLoading = false }) {
  const [formData, setFormData] = useState({
    type: 'running',
    durationMinutes: '',
    distanceKm: '',
    caloriesBurned: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const activityTypes = ['running', 'walking', 'cycling', 'strength', 'other'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.durationMinutes || formData.durationMinutes <= 0) {
      newErrors.durationMinutes = 'Duration must be greater than 0';
    }
    if (formData.distanceKm && formData.distanceKm < 0) {
      newErrors.distanceKm = 'Distance cannot be negative';
    }
    if (formData.caloriesBurned && formData.caloriesBurned < 0) {
      newErrors.caloriesBurned = 'Calories cannot be negative';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      userId,
      type: formData.type,
      durationMinutes: Number(formData.durationMinutes),
      distanceKm: formData.distanceKm ? Number(formData.distanceKm) : null,
      caloriesBurned: formData.caloriesBurned ? Number(formData.caloriesBurned) : null,
      notes: formData.notes,
    });

    setFormData({
      type: 'running',
      durationMinutes: '',
      distanceKm: '',
      caloriesBurned: '',
      notes: '',
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Activity Type</label>
        <select
          className="form-select"
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          {activityTypes.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Duration (minutes) <span className="text-danger">*</span>
        </label>
        <input
          type="number"
          className={`form-control ${errors.durationMinutes ? 'is-invalid' : ''}`}
          name="durationMinutes"
          value={formData.durationMinutes}
          onChange={handleChange}
          placeholder="30"
          min="1"
        />
        {errors.durationMinutes && <div className="invalid-feedback d-block">{errors.durationMinutes}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Distance (km)</label>
        <input
          type="number"
          className={`form-control ${errors.distanceKm ? 'is-invalid' : ''}`}
          name="distanceKm"
          value={formData.distanceKm}
          onChange={handleChange}
          placeholder="5"
          min="0"
          step="0.1"
        />
        {errors.distanceKm && <div className="invalid-feedback d-block">{errors.distanceKm}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Calories Burned</label>
        <input
          type="number"
          className={`form-control ${errors.caloriesBurned ? 'is-invalid' : ''}`}
          name="caloriesBurned"
          value={formData.caloriesBurned}
          onChange={handleChange}
          placeholder="250"
          min="0"
        />
        {errors.caloriesBurned && <div className="invalid-feedback d-block">{errors.caloriesBurned}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Notes</label>
        <textarea
          className="form-control"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="How did it feel? Any observations?"
          rows="3"
        />
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
        {isLoading ? 'Logging...' : 'Log Activity'}
      </button>
    </form>
  );
}

export function UserForm({ onSubmit, isLoading = false, initialData = null }) {
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      email: '',
      passwordHash: '',
      role: 'student',
      level: 1,
    }
  );

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Invalid email format';
    }
    if (!initialData && !formData.passwordHash) {
      newErrors.passwordHash = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: formData.name,
      email: formData.email,
      passwordHash: formData.passwordHash,
      role: formData.role,
      level: Number(formData.level),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">
          Name <span className="text-danger">*</span>
        </label>
        <input
          type="text"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
        />
        {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">
          Email <span className="text-danger">*</span>
        </label>
        <input
          type="email"
          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john@example.com"
        />
        {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
      </div>

      {!initialData && (
        <div className="mb-3">
          <label className="form-label">
            Password <span className="text-danger">*</span>
          </label>
          <input
            type="password"
            className={`form-control ${errors.passwordHash ? 'is-invalid' : ''}`}
            name="passwordHash"
            value={formData.passwordHash}
            onChange={handleChange}
            placeholder="••••••••"
          />
          {errors.passwordHash && <div className="invalid-feedback d-block">{errors.passwordHash}</div>}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Role</label>
        <select className="form-select" name="role" value={formData.role} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Level</label>
        <input
          type="number"
          className="form-control"
          name="level"
          value={formData.level}
          onChange={handleChange}
          min="1"
          max="10"
        />
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
        {isLoading ? 'Saving...' : initialData ? 'Update User' : 'Create User'}
      </button>
    </form>
  );
}

export function TeamForm({ onSubmit, isLoading = false, members = [] }) {
  const [formData, setFormData] = useState({
    name: '',
    coachId: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Team name is required';
    if (!formData.coachId) newErrors.coachId = 'Coach is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: formData.name,
      coachId: formData.coachId,
      members: [],
    });

    setFormData({ name: '', coachId: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">
          Team Name <span className="text-danger">*</span>
        </label>
        <input
          type="text"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Fit Fighters"
        />
        {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">
          Coach <span className="text-danger">*</span>
        </label>
        <select
          className={`form-select ${errors.coachId ? 'is-invalid' : ''}`}
          name="coachId"
          value={formData.coachId}
          onChange={handleChange}
        >
          <option value="">Select a coach</option>
          {members.map((member) => (
            <option key={member._id} value={member._id}>
              {member.name} ({member.role})
            </option>
          ))}
        </select>
        {errors.coachId && <div className="invalid-feedback d-block">{errors.coachId}</div>}
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
        {isLoading ? 'Creating...' : 'Create Team'}
      </button>
    </form>
  );
}
