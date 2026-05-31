import { Container, Row, Col, Card, ProgressBar, Table, Badge } from 'react-bootstrap';
import PageHero from '../../components/common/PageHero';
import { useAuth } from '../../context/AuthContext';

const ENROLLED_MODULES = [
  { name: 'React Fundamentals', progress: 85 },
  { name: 'Node.js APIs', progress: 60 },
  { name: 'MongoDB Essentials', progress: 40 },
];

const ASSIGNMENTS = [
  { title: 'Build a REST API', status: 'Submitted', due: '2026-05-30' },
  { title: 'React SPA Project', status: 'In Progress', due: '2026-06-10' },
  { title: 'Database Design', status: 'Pending', due: '2026-06-20' },
];

const StudentDashboard = () => {
  const { user } = useAuth();

  return (
    <>
      <PageHero
        title="Student Dashboard"
        subtitle={`Welcome back, ${user?.name || 'Student'}`}
      />
      <Container className="pb-5">
        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-primary mb-0">3</h3>
              <small className="text-muted">Enrolled Modules</small>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-success mb-0">62%</h3>
              <small className="text-muted">Overall Progress</small>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-warning mb-0">1</h3>
              <small className="text-muted">Pending Assignments</small>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={6}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Header className="bg-white fw-semibold">
                Enrolled Modules
              </Card.Header>
              <Card.Body>
                {ENROLLED_MODULES.map((mod) => (
                  <div key={mod.name} className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span>{mod.name}</span>
                      <span className="text-muted">{mod.progress}%</span>
                    </div>
                    <ProgressBar now={mod.progress} variant="primary" />
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Header className="bg-white fw-semibold">Assignments</Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Status</th>
                      <th>Due</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ASSIGNMENTS.map((item) => (
                      <tr key={item.title}>
                        <td>{item.title}</td>
                        <td>
                          <Badge
                            bg={
                              item.status === 'Submitted'
                                ? 'success'
                                : item.status === 'In Progress'
                                  ? 'warning'
                                  : 'secondary'
                            }
                          >
                            {item.status}
                          </Badge>
                        </td>
                        <td>{item.due}</td>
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

export default StudentDashboard;
