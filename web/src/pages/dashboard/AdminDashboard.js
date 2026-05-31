import { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Badge,
  Modal,
  Form,
} from 'react-bootstrap';
import PageHero from '../../components/common/PageHero';
import { useAuth } from '../../context/AuthContext';

const INITIAL_COURSES = [
  { id: 'C1', title: 'MEAN Stack Mastery', category: 'MEAN', status: 'Active' },
  { id: 'C2', title: 'MERN Stack Bootcamp', category: 'MERN', status: 'Active' },
  { id: 'C3', title: 'DevOps Foundations', category: 'DevOps', status: 'Active' },
];

const INITIAL_USERS = [
  { id: 1, name: 'Alex Student', role: 'student', status: 'Active' },
  { id: 2, name: 'Dr. Jane Faculty', role: 'faculty', status: 'Active' },
  { id: 3, name: 'System Admin', role: 'admin', status: 'Active' },
];

const AdminDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [showModal, setShowModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    category: 'MERN',
  });

  const handleAddCourse = (event) => {
    event.preventDefault();
    if (!newCourse.title) return;

    setCourses((prev) => [
      ...prev,
      {
        id: `C${prev.length + 1}`,
        title: newCourse.title,
        category: newCourse.category,
        status: 'Active',
      },
    ]);
    setNewCourse({ title: '', category: 'MERN' });
    setShowModal(false);
  };

  const handleDeleteCourse = (courseId) => {
    setCourses((prev) => prev.filter((course) => course.id !== courseId));
  };

  const toggleUserRole = (userId) => {
    setUsers((prev) =>
      prev.map((entry) =>
        entry.id === userId
          ? {
              ...entry,
              role: entry.role === 'student' ? 'faculty' : 'student',
            }
          : entry
      )
    );
  };

  return (
    <>
      <PageHero
        title="Admin Dashboard"
        subtitle={`System Administrator: ${user?.name || 'Admin'}`}
      />
      <Container className="pb-5">
        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-primary mb-0">{courses.length}</h3>
              <small className="text-muted">Total Courses</small>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-success mb-0">{users.length}</h3>
              <small className="text-muted">Registered Users</small>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-info mb-0">3</h3>
              <small className="text-muted">Payment Gateways</small>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={7}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                <span className="fw-semibold">Course Management (CRUD)</span>
                <Button size="sm" onClick={() => setShowModal(true)}>
                  Add Course
                </Button>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course.id}>
                        <td>{course.id}</td>
                        <td>{course.title}</td>
                        <td>{course.category}</td>
                        <td>
                          <Badge bg="success">{course.status}</Badge>
                        </td>
                        <td>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteCourse(course.id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={5}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white fw-semibold">
                User Management Console
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Role</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((entry) => (
                      <tr key={entry.id}>
                        <td>{entry.name}</td>
                        <td>
                          <Badge
                            bg={
                              entry.role === 'admin'
                                ? 'danger'
                                : entry.role === 'faculty'
                                  ? 'warning'
                                  : 'primary'
                            }
                          >
                            {entry.role}
                          </Badge>
                        </td>
                        <td>
                          {entry.role !== 'admin' && (
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              onClick={() => toggleUserRole(entry.id)}
                            >
                              Toggle Role
                            </Button>
                          )}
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

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add New Course</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddCourse}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Course Title</Form.Label>
              <Form.Control
                value={newCourse.title}
                onChange={(event) =>
                  setNewCourse((prev) => ({
                    ...prev,
                    title: event.target.value,
                  }))
                }
                required
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Category</Form.Label>
              <Form.Select
                value={newCourse.category}
                onChange={(event) =>
                  setNewCourse((prev) => ({
                    ...prev,
                    category: event.target.value,
                  }))
                }
              >
                <option value="MEAN">MEAN</option>
                <option value="MERN">MERN</option>
                <option value="DevOps">DevOps</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Course
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default AdminDashboard;
