import { useEffect, useState } from 'react';
import { Card, Spinner, Alert, Table, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { fetchExternalData } from '../../services/externalDataService';

const ExternalDataCard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await fetchExternalData();
        setItems(result.items.slice(0, 5));
      } catch (err) {
        setError(err.message || 'Unable to load external data feed.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <Card className="shadow-sm border-0 h-100">
      <Card.Header className="bg-white fw-semibold d-flex justify-content-between align-items-center">
        External Data
        <Link to="/external-data" className="small">View all</Link>
      </Card.Header>
      <Card.Body className="p-0">
        {loading && (
          <div className="text-center py-3">
            <Spinner animation="border" size="sm" variant="primary" />
          </div>
        )}
        {error && <Alert variant="danger" className="small m-2 mb-0">{error}</Alert>}
        {!loading && !error && (
          <Table responsive size="sm" className="mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {items.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td className="text-truncate" style={{ maxWidth: 120 }}>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
        {!loading && !error && items.length > 0 && (
          <div className="px-2 pb-2">
            <Badge bg="secondary">{items.length} of 10 users</Badge>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ExternalDataCard;
