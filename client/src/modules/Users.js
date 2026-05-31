import { useCallback, useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import UserList from '../components/users/UserList';
import UserForm from '../components/users/UserForm';
import EditUser from '../components/users/EditUser';
import * as userApi from '../services/userApiService';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await userApi.fetchUsers();
      setUsers(data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Failed to load users. Ensure MySQL is running and api/.env is configured.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleAdd = async (payload) => {
    setActionLoading(true);
    try {
      await userApi.createUser(payload);
      await loadUsers();
    } finally {
      setActionLoading(false);
    }
  };

  const handleSave = async (id, payload) => {
    setActionLoading(true);
    try {
      await userApi.updateUser(id, payload);
      await loadUsers();
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    setDeletingId(id);
    try {
      await userApi.deleteUser(id);
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete user.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <PageHero
        title="Users (MySQL)"
        subtitle="CRUD demo connected to lms_portal.users via Express API."
      />
      <Container className="pb-5">
        <Row className="g-4">
          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white fw-semibold">Add User</Card.Header>
              <Card.Body>
                <UserForm onSubmit={handleAdd} loading={actionLoading} />
              </Card.Body>
            </Card>
          </Col>
          <Col lg={8}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white fw-semibold">User List</Card.Header>
              <Card.Body className="p-0">
                <UserList
                  users={users}
                  loading={loading}
                  error={error}
                  onEdit={setEditingUser}
                  onDelete={handleDelete}
                  deletingId={deletingId}
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <EditUser
          user={editingUser}
          show={Boolean(editingUser)}
          onHide={() => setEditingUser(null)}
          onSave={handleSave}
          loading={actionLoading}
        />
      </Container>
    </>
  );
};

export default Users;
