import { useEffect, useState } from 'react';
import { Card, ListGroup, Spinner, Alert } from 'react-bootstrap';
import { fetchExternalData } from '../../services/externalDataService';

const ExternalDataCard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchExternalData();
        setItems(data);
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
      <Card.Header className="bg-white fw-semibold">
        External Data Feed
      </Card.Header>
      <Card.Body>
        {loading && (
          <div className="text-center py-3">
            <Spinner animation="border" size="sm" variant="primary" />
          </div>
        )}
        {error && <Alert variant="danger">{error}</Alert>}
        {!loading && !error && (
          <ListGroup variant="flush">
            {items.map((item) => (
              <ListGroup.Item key={item.id} className="px-0">
                <strong>{item.title || `Item ${item.id}`}</strong>
                <p className="mb-0 small text-muted text-truncate">
                  {item.body || JSON.stringify(item).slice(0, 80)}
                </p>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
};

export default ExternalDataCard;
