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
  Spinner,
} from 'react-bootstrap';
import PageHero from '../../components/common/PageHero';
import { useAuth } from '../../context/AuthContext';
import { getUsers, createUser, updateUser } from '../../services/userService';
import { getCourses, createCourse } from '../../services/courseService';

const EMPTY_STUDENT = { userId: '', name: '', email: '', role: 'student', password: '' };
const EMPTY_COURSE = { id: '', title: '', category: 'MERN', description: '', stack: 'React,Node' };

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [studentForm, setStudentForm] = useState(EMPTY_STUDENT);
  const [courseForm, setCourseForm] = useState(EMPTY_COURSE);

  const loadData = async () => {
    setLoading(true);
    try {
      const [userData, courseData] = await Promise.all([getUsers(), getCourses()]);
      setStudents(userData.filter((entry) => entry.role === 'student'));
      setCourses(courseData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveStudent = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      if (editStudent) {
        await updateUser(editStudent.id, {
          name: studentForm.name,
          email: studentForm.email,
        });
        setMessage('Student updated successfully.');
      } else {
        await createUser({ ...studentForm, role: 'student' });
        setMessage('Student account created.');
      }
      setShowStudentModal(false);
      loadData();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to save student.');
    }
  };

  const handleSaveCourse = async (event) => {
    event.preventDefault();
    try {
      await createCourse({
        ...courseForm,
        stack: courseForm.stack.split(',').map((item) => item.trim()),
        featured: false,
      });
      setMessage('Course created successfully.');
      setShowCourseModal(false);
      setCourseForm(EMPTY_COURSE);
      loadData();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to create course.');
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
      <PageHero title="Faculty Dashboard" subtitle={`Instructor: ${user?.name || 'Faculty'}`} />
      <Container className="pb-5">
        {message && <Alert variant="info">{message}</Alert>}

        <Row className="g-4 mb-4">
          <Col md={6}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-primary mb-0">{students.length}</h3>
              <small className="text-muted">Students</small>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="dashboard-stat border-0 shadow-sm text-center p-3">
              <h3 className="text-success mb-0">{courses.length}</h3>
              <small className="text-muted">Available Courses</small>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={6}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                <span className="fw-semibold">Student Management</span>
                <Button size="sm" onClick={() => { setEditStudent(null); setStudentForm(EMPTY_STUDENT); setShowStudentModal(true); }}>Add Student</Button>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead><tr><th>Name</th><th>User ID</th><th>Action</th></tr></thead>
                  <tbody>
                    {students.map((entry) => (
                      <tr key={entry.id}>
                        <td>{entry.name}</td>
                        <td>{entry.userId || entry.user_id}</td>
                        <td>
                          <Button variant="outline-secondary" size="sm" onClick={() => {
                            setEditStudent(entry);
                            setStudentForm({ userId: entry.userId || entry.user_id, name: entry.name, email: entry.email, role: 'student', password: '' });
                            setShowStudentModal(true);
                          }}>Edit</Button>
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
              <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                <span className="fw-semibold">Course Management</span>
                <Button size="sm" onClick={() => setShowCourseModal(true)}>Create Course</Button>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0">
                  <thead><tr><th>ID</th><th>Title</th><th>Category</th></tr></thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course.id}>
                        <td>{course.id}</td>
                        <td>{course.title}</td>
                        <td><Badge bg="info" text="dark">{course.category}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Modal show={showStudentModal} onHide={() => setShowStudentModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>{editStudent ? 'Edit Student' : 'Add Student'}</Modal.Title></Modal.Header>
        <Form onSubmit={handleSaveStudent}>
          <Modal.Body>
            {!editStudent && (
              <Form.Group className="mb-3">
                <Form.Label>User ID</Form.Label>
                <Form.Control value={studentForm.userId} onChange={(e) => setStudentForm({ ...studentForm, userId: e.target.value })} required />
              </Form.Group>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control value={studentForm.name} onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" value={studentForm.email} onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })} required />
            </Form.Group>
            {!editStudent && (
              <Form.Group>
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" value={studentForm.password} onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })} placeholder="Default: student123" />
              </Form.Group>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowStudentModal(false)}>Cancel</Button>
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

export default FacultyDashboard;
