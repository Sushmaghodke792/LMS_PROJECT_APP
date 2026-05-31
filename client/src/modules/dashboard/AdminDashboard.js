import { useEffect, useState } from 'react';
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
  Alert,
  InputGroup,
  Spinner,
} from 'react-bootstrap';
import PageHero from '../../components/common/PageHero';
import { useAuth } from '../../context/AuthContext';
import { getUsers, createUser, updateUser } from '../../services/userService';
import { getCourses, createCourse, deleteCourse } from '../../services/courseService';
import ContactUsCrudPanel from '../../components/contact/ContactUsCrudPanel';

const EMPTY_USER = { userId: '', name: '', email: '', role: 'student', password: '' };
const EMPTY_COURSE = { id: '', title: '', category: 'MERN', description: '', stack: 'React,Node', featured: false };

const AdminDashboard = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageVariant, setMessageVariant] = useState('info');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [userForm, setUserForm] = useState(EMPTY_USER);
  const [courseForm, setCourseForm] = useState(EMPTY_COURSE);
  const loadData = async () => {
    setLoading(true);
    try {
      const [userData, courseData] = await Promise.all([getUsers(), getCourses()]);
      setUsers(userData);
      setCourses(courseData);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, variant = 'info') => {
    setMessage(text);
    setMessageVariant(variant);
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddUser = (role) => {
    setEditUser(null);
    setUserForm({ ...EMPTY_USER, role });
    setShowUserModal(true);
  };

  const openEditUser = (entry) => {
    setEditUser(entry);
    setUserForm({
      userId: entry.userId || entry.user_id,
      name: entry.name,
      email: entry.email,
      role: entry.role,
      password: '',
    });
    setShowUserModal(true);
  };

  const handleSaveUser = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      if (editUser) {
        await updateUser(editUser.id, {
          name: userForm.name,
          email: userForm.email,
          role: userForm.role,
        });
        setMessage('User updated successfully.');
      } else {
        await createUser(userForm);
        setMessage(`${userForm.role} account created successfully.`);
      }
      setShowUserModal(false);
      loadData();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to save user.');
    }
  };

  const handleSaveCourse = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      await createCourse({
        ...courseForm,
        stack: courseForm.stack.split(',').map((item) => item.trim()),
      });
      setMessage('Course created successfully.');
      setShowCourseModal(false);
      setCourseForm(EMPTY_COURSE);
      loadData();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to create course.');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    try {
      await deleteCourse(courseId);
      setMessage('Course deleted.');
      loadData();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to delete course.');
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <>
      <PageHero title="Admin Dashboard" subtitle={`Administrator: ${user?.name || 'Admin'}`} />
      <Container className="pb-5">
        {message && (
          <Alert variant={messageVariant} dismissible onClose={() => setMessage('')}>
            {message}
          </Alert>
        )}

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
              <small className="text-muted">Total Users</small>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-warning mb-0">{users.filter((u) => u.role === 'faculty').length}</h3>
              <small className="text-muted">Faculty Members</small>
            </Card>
          </Col>
        </Row>

        <ContactUsCrudPanel onMessage={showMessage} />

        <Row className="g-4">
          <Col lg={7}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white d-flex flex-wrap gap-2 justify-content-between align-items-center">
                <span className="fw-semibold">Course Management</span>
                <Button size="sm" onClick={() => setShowCourseModal(true)}>Add Course</Button>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr><th>ID</th><th>Title</th><th>Category</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course.id}>
                        <td>{course.id}</td>
                        <td>{course.title}</td>
                        <td>{course.category}</td>
                        <td>
                          <Button variant="outline-danger" size="sm" onClick={() => handleDeleteCourse(course.id)}>Delete</Button>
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
              <Card.Header className="bg-white d-flex flex-wrap gap-2 justify-content-between align-items-center">
                <span className="fw-semibold">User Management</span>
                <div className="d-flex gap-1">
                  <Button size="sm" variant="outline-primary" onClick={() => openAddUser('student')}>+ Student</Button>
                  <Button size="sm" variant="outline-warning" onClick={() => openAddUser('faculty')}>+ Faculty</Button>
                </div>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr><th>Name</th><th>Role</th><th>Action</th></tr>
                  </thead>
                  <tbody>
                    {users.map((entry) => (
                      <tr key={entry.id}>
                        <td>{entry.name}</td>
                        <td><Badge bg={entry.role === 'admin' ? 'danger' : entry.role === 'faculty' ? 'warning' : 'primary'}>{entry.role}</Badge></td>
                        <td>
                          {entry.role !== 'admin' && (
                            <Button variant="outline-secondary" size="sm" onClick={() => openEditUser(entry)}>Edit</Button>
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

      <Modal show={showUserModal} onHide={() => setShowUserModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>{editUser ? 'Edit User' : 'Add User'}</Modal.Title></Modal.Header>
        <Form onSubmit={handleSaveUser}>
          <Modal.Body>
            {!editUser && (
              <Form.Group className="mb-3">
                <Form.Label>User ID</Form.Label>
                <Form.Control value={userForm.userId} onChange={(e) => setUserForm({ ...userForm, userId: e.target.value })} required />
              </Form.Group>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} required />
            </Form.Group>
            {!editUser && (
              <>
                <Form.Group className="mb-3">
                  <Form.Label>Role</Form.Label>
                  <Form.Select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} placeholder="Default: student123" />
                </Form.Group>
              </>
            )}
            {editUser && (
              <Form.Group>
                <Form.Label>Role</Form.Label>
                <Form.Select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                </Form.Select>
              </Form.Group>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowUserModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <Modal show={showCourseModal} onHide={() => setShowCourseModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>Create Course</Modal.Title></Modal.Header>
        <Form onSubmit={handleSaveCourse}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Course ID</Form.Label>
              <Form.Control value={courseForm.id} onChange={(e) => setCourseForm({ ...courseForm, id: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select value={courseForm.category} onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}>
                <option value="MEAN">MEAN</option>
                <option value="MERN">MERN</option>
                <option value="DevOps">DevOps</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} value={courseForm.description} onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })} />
            </Form.Group>
            <Form.Group>
              <Form.Label>Stack (comma separated)</Form.Label>
              <Form.Control value={courseForm.stack} onChange={(e) => setCourseForm({ ...courseForm, stack: e.target.value })} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCourseModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default AdminDashboard;
