import { useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  ProgressBar,
  Table,
  Badge,
  Button,
  Form,
  InputGroup,
  Alert,
  Spinner,
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PageHero from '../../components/common/PageHero';
import { useAuth } from '../../context/AuthContext';
import { getCourses } from '../../services/courseService';
import { getEnrollments, saveEnrollment, purchaseCourse } from '../../utils/enrollments';

const PRICES = { C1: 79, C2: 99, C3: 89, C4: 69 };

const StudentDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState(getEnrollments());
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data.map((course) => ({ ...course, price: PRICES[course.id] || 49 })));
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubscribe = (course) => {
    const updated = saveEnrollment(course);
    setEnrollments(updated);
    setMessage(`Subscribed to "${course.title}" successfully.`);
  };

  const handlePurchase = (course) => {
    const updated = purchaseCourse(course);
    setEnrollments(updated);
    setMessage(`Purchased "${course.title}" for $${course.price}.`);
  };

  const isEnrolled = (courseId) => enrollments.some((entry) => entry.id === courseId);

  return (
    <>
      <PageHero title="Student Dashboard" subtitle={`Welcome, ${user?.name || 'Student'}`} />
      <Container className="pb-5">
        {message && <Alert variant="success" dismissible onClose={() => setMessage('')}>{message}</Alert>}

        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-primary mb-0">{enrollments.length}</h3>
              <small className="text-muted">My Courses</small>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-success mb-0">{enrollments.filter((e) => e.status === 'Purchased').length}</h3>
              <small className="text-muted">Purchased</small>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-warning mb-0">{enrollments.filter((e) => e.status === 'Subscribed').length}</h3>
              <small className="text-muted">Subscribed</small>
            </Card>
          </Col>
        </Row>

        <Card className="border-0 shadow-sm mb-4">
          <Card.Header className="bg-white fw-semibold">Search & Enroll in Courses</Card.Header>
          <Card.Body>
            <InputGroup className="mb-3">
              <Form.Control
                placeholder="Search courses by title or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button variant="outline-primary">Search</Button>
            </InputGroup>
            {loading ? (
              <div className="text-center py-4"><Spinner animation="border" size="sm" /></div>
            ) : (
              <Row xs={1} md={2} className="g-3">
                {filteredCourses.map((course) => (
                  <Col key={course.id}>
                    <Card className="h-100 border">
                      <Card.Body className="d-flex flex-column">
                        <div className="d-flex justify-content-between">
                          <Badge bg="primary">{course.id}</Badge>
                          <strong className="text-success">${course.price}</strong>
                        </div>
                        <Card.Title className="h6 mt-2">{course.title}</Card.Title>
                        <Card.Text className="small text-muted flex-grow-1">{course.description}</Card.Text>
                        <div className="d-flex flex-wrap gap-2 mt-2">
                          {!isEnrolled(course.id) ? (
                            <>
                              <Button size="sm" variant="outline-primary" onClick={() => handleSubscribe(course)}>Subscribe</Button>
                              <Button size="sm" variant="primary" onClick={() => handlePurchase(course)}>Purchase</Button>
                            </>
                          ) : (
                            <Badge bg="success">{enrollments.find((e) => e.id === course.id)?.status}</Badge>
                          )}
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
            <div className="mt-3">
              <Link to="/subscription">View subscription plans →</Link>
            </div>
          </Card.Body>
        </Card>

        <Row className="g-4">
          <Col lg={6}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Header className="bg-white fw-semibold">My Enrolled Courses</Card.Header>
              <Card.Body>
                {enrollments.length === 0 ? (
                  <p className="text-muted mb-0">No courses yet. Search and subscribe above.</p>
                ) : (
                  enrollments.map((entry) => (
                    <div key={entry.id} className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <span>{entry.title}</span>
                        <Badge bg={entry.status === 'Purchased' ? 'success' : 'warning'}>{entry.status}</Badge>
                      </div>
                      <ProgressBar now={entry.status === 'Purchased' ? 75 : 30} variant="primary" />
                    </div>
                  ))
                )}
              </Card.Body>
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Header className="bg-white fw-semibold">Assignments</Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead><tr><th>Task</th><th>Status</th><th>Due</th></tr></thead>
                  <tbody>
                    <tr><td>React SPA Project</td><td><Badge bg="warning">In Progress</Badge></td><td>2026-06-10</td></tr>
                    <tr><td>Build a REST API</td><td><Badge bg="success">Submitted</Badge></td><td>2026-05-30</td></tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default StudentDashboard;
