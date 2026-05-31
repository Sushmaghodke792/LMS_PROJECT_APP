import { Table, Button, Spinner, Alert, Badge } from 'react-bootstrap';

const UserList = ({ users, loading, error, onEdit, onDelete, deletingId }) => {
  if (loading) {
    return (
      <div className="text-center py-4">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (!users.length) {
    return <Alert variant="info">No users yet. Add one using the form above.</Alert>;
  }

  return (
    <div className="table-responsive">
      <Table striped hover className="mb-0 align-middle">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Created</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <Badge bg="secondary">{user.id}</Badge>
              </td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td className="small text-muted">
                {user.created_at
                  ? new Date(user.created_at).toLocaleString()
                  : '—'}
              </td>
              <td className="text-end">
                <Button
                  size="sm"
                  variant="outline-primary"
                  className="me-2"
                  onClick={() => onEdit(user)}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => onDelete(user.id)}
                  disabled={deletingId === user.id}
                >
                  {deletingId === user.id ? 'Deleting…' : 'Delete'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default UserList;
