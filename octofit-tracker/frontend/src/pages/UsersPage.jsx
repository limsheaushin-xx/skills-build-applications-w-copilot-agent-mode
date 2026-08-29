import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { UserCard } from '../components/Card';
import { UserForm } from '../components/Forms';
import { LoadingSpinner, ErrorMessage, SuccessMessage, EmptyState, Modal } from '../components/Utils';

export function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await api.getUsers();
      setUsers(response?.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load users');
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateUser = async (userData) => {
    try {
      setFormLoading(true);
      setError('');
      const response = await api.createUser(userData);
      setUsers([...users, response.data]);
      setShowModal(false);
      setSuccess('User created successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to create user');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateUser = async (userData) => {
    try {
      setFormLoading(true);
      setError('');
      const response = await api.updateUser(editingUser._id, userData);
      setUsers(users.map((u) => (u._id === editingUser._id ? response.data : u)));
      setShowModal(false);
      setEditingUser(null);
      setSuccess('User updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update user');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      setError('');
      await api.deleteUser(userId);
      setUsers(users.filter((u) => u._id !== userId));
      setSuccess('User deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to delete user');
    }
  };

  const handleOpenCreate = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  if (isLoading) return <LoadingSpinner message="Loading users..." />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>👥 Users</h2>
        <button className="btn btn-primary" onClick={handleOpenCreate}>
          + Add User
        </button>
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError('')} />}
      {success && <SuccessMessage message={success} onClose={() => setSuccess('')} />}

      {users.length === 0 ? (
        <EmptyState
          icon="👤"
          title="No users yet"
          message="Get started by creating your first user profile"
          action={{ label: 'Create User', onClick: handleOpenCreate }}
        />
      ) : (
        <div className="row">
          {users.map((user) => (
            <div key={user._id} className="col-md-6 col-lg-4 mb-3">
              <div className="position-relative">
                <UserCard user={user} />
                <div className="position-absolute top-0 end-0 p-2">
                  <button
                    className="btn btn-sm btn-outline-primary me-1"
                    onClick={() => handleOpenEdit(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteUser(user._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={showModal}
        title={editingUser ? 'Edit User' : 'Create New User'}
        onClose={() => setShowModal(false)}
        size="md"
      >
        {editingUser ? (
          <UserForm
            initialData={{
              name: editingUser.name,
              email: editingUser.email,
              role: editingUser.role,
              level: editingUser.level,
            }}
            onSubmit={handleUpdateUser}
            isLoading={formLoading}
          />
        ) : (
          <UserForm onSubmit={handleCreateUser} isLoading={formLoading} />
        )}
      </Modal>
    </div>
  );
}
