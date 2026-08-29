import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { TeamCard } from '../components/Card';
import { TeamForm } from '../components/Forms';
import { LoadingSpinner, ErrorMessage, SuccessMessage, EmptyState, Modal } from '../components/Utils';

export function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    loadTeamsAndMembers();
  }, []);

  const loadTeamsAndMembers = async () => {
    try {
      setIsLoading(true);
      setError('');
      const [teamsResponse, membersResponse] = await Promise.all([
        api.getTeams(),
        api.getUsers(),
      ]);
      setTeams(teamsResponse?.data || []);
      setMembers(membersResponse?.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load teams');
      setTeams([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTeam = async (teamData) => {
    try {
      setFormLoading(true);
      setError('');
      const response = await api.createTeam(teamData);
      setTeams([...teams, response.data]);
      setShowModal(false);
      setSuccess('Team created successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to create team');
    } finally {
      setFormLoading(false);
    }
  };

  if (isLoading) return <LoadingSpinner message="Loading teams..." />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>👥 Teams</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Create Team
        </button>
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError('')} />}
      {success && <SuccessMessage message={success} onClose={() => setSuccess('')} />}

      {teams.length === 0 ? (
        <EmptyState
          icon="🏢"
          title="No teams yet"
          message="Build team spirit by creating your first team"
          action={{ label: 'Create Team', onClick: () => setShowModal(true) }}
        />
      ) : (
        <div className="row">
          {teams.map((team) => (
            <div key={team._id} className="col-md-6 col-lg-4 mb-3">
              <TeamCard team={team} />
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={showModal}
        title="Create New Team"
        onClose={() => setShowModal(false)}
        size="md"
      >
        <TeamForm
          onSubmit={handleCreateTeam}
          isLoading={formLoading}
          members={members}
        />
      </Modal>
    </div>
  );
}
