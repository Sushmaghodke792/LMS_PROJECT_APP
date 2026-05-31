import { useEffect, useState } from 'react';
import { Row, Col, Card, Spinner } from 'react-bootstrap';
import { getCourses } from '../../services/courseService';

const CourseOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOffers = async () => {
      try {
        const courses = await getCourses();
        setOffers(courses.filter((course) => course.offer));
      } finally {
        setLoading(false);
      }
    };

    loadOffers();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-4">
        <Spinner animation="border" size="sm" variant="warning" />
      </div>
    );
  }

  return (
    <Row xs={1} sm={2} lg={3} className="g-3">
      {offers.map((course) => (
        <Col key={course.id}>
          <Card className="offer-card h-100 border-0 shadow-sm">
            <Card.Body>
              <div className="offer-badge mb-2">{course.id}</div>
              <Card.Title className="h5">{course.title}</Card.Title>
              <Card.Text className="offer-text mb-0">{course.offer}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default CourseOffers;
