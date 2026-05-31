import { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import { fetchExternalData } from '../services/externalDataService';

const ExternalData = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchExternalData();
        setItems(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch external REST API data.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <>
      <PageHero
        title="External Data Integration"
        subtitle="Live data pulled from a third-party REST API via Axios."
      />
      <Container className="pb-5">
        {loading && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
          </div>
        )}
        {error && <Alert variant="danger">{error}</Alert>}
        {!loading && !error && (
          <Row xs={1} md={2} className="g-4">
            {items.map((item) => (
              <Col key={item.id}>
                <Card className="h-100 shadow-sm border-0">
                  <Card.Body>
                    <Card.Title>{item.title || `Record ${item.id}`}</Card.Title>
                    <Card.Text className="text-muted">
                      {item.body || 'No description available.'}
                    </Card.Text>
                    <small className="text-primary">ID: {item.id}</small>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </>
  );
};

export default ExternalData;
