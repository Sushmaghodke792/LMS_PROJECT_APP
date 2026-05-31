import { useEffect, useState } from 'react';
import { Row, Col, Card, Spinner, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getFeaturedCourses } from '../../services/courseService';

const PopularCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await getFeaturedCourses();
        setCourses(data);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {courses.map((course) => (
        <Col key={course.id}>
          <Card className="h-100 course-card shadow-sm border-0">
            <Card.Body className="d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <Badge bg="primary">{course.id}</Badge>
                <Badge bg="secondary">{course.category}</Badge>
              </div>
              <Card.Title>{course.title}</Card.Title>
              <Card.Text className="text-muted flex-grow-1">
                {course.description}
              </Card.Text>
              <div className="stack-tags mb-3">
                {course.stack.map((tech) => (
                  <Badge key={tech} bg="light" text="dark" className="me-1 mb-1">
                    {tech}
                  </Badge>
                ))}
              </div>
              <Link to="/courses" className="btn btn-outline-primary btn-sm align-self-start">
                View Track
              </Link>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default PopularCourses;
