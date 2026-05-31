import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import PageHero from '../../components/common/PageHero';
import { useAuth } from '../../context/AuthContext';

const ASSIGNED_COURSES = [
  { id: 'C2', title: 'MERN Stack Bootcamp', students: 24 },
  { id: 'C4', title: 'Advanced MERN Projects', students: 12 },
];

const PENDING_REVIEWS = [
  { student: 'Alex Student', assignment: 'React SPA Project', submitted: '2026-05-20' },
  { student: 'Sam Learner', assignment: 'Build a REST API', submitted: '2026-05-21' },
];

const COHORT_PROGRESS = [
  { student: 'Alex Student', course: 'MERN', progress: 62 },
  { student: 'Sam Learner', course: 'MERN', progress: 78 },
  { student: 'Jordan Dev', course: 'MEAN', progress: 45 },
];

const FacultyDashboard = () => {
  const { user } = useAuth();

  return (
    <>
      <PageHero
        title="Faculty Dashboard"
        subtitle={`Instructor: ${user?.name || 'Faculty'}`}
      />
      <Container className="pb-5">
        <Row className="g-4 mb-4">
          {ASSIGNED_COURSES.map((course) => (
            <Col md={6} key={course.id}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <Badge bg="primary" className="mb-2">
                    {course.id}
                  </Badge>
                  <Card.Title>{course.title}</Card.Title>
                  <Card.Text className="text-muted">
                    {course.students} enrolled students
                  </Card.Text>
                  <Button variant="outline-primary" size="sm">
                    Manage Modules
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="g-4">
          <Col lg={6}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white fw-semibold">
                Assignment Review Queue
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Assignment</th>
                      <th>Submitted</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PENDING_REVIEWS.map((item) => (
                      <tr key={`${item.student}-${item.assignment}`}>
                        <td>{item.student}</td>
                        <td>{item.assignment}</td>
                        <td>{item.submitted}</td>
                        <td>
                          <Button variant="success" size="sm">
                            Grade
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white fw-semibold">
                Student Progress Monitoring
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Track</th>
                      <th>Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COHORT_PROGRESS.map((item) => (
                      <tr key={item.student}>
                        <td>{item.student}</td>
                        <td>{item.course}</td>
                        <td>
                          <Badge
                            bg={
                              item.progress >= 70
                                ? 'success'
                                : item.progress >= 50
                                  ? 'warning'
                                  : 'danger'
                            }
                          >
                            {item.progress}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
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

export default FacultyDashboard;
