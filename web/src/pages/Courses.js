import { useEffect, useState } from 'react';
import { Container, Row, Col, Nav, Spinner } from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import CourseCard from '../components/courses/CourseCard';
import { getCoursesByCategory } from '../services/courseService';

const CATEGORIES = ['All', 'MEAN', 'MERN', 'DevOps'];

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      try {
        const data = await getCoursesByCategory(activeCategory);
        setCourses(data);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, [activeCategory]);

  return (
    <>
      <PageHero
        title="Course & Track Catalog"
        subtitle="Browse MEAN, MERN, and DevOps training tracks with full stack competencies."
      />
      <Container className="pb-5">
        <Nav variant="pills" className="category-nav flex-wrap gap-2 mb-4">
          {CATEGORIES.map((category) => (
            <Nav.Item key={category}>
              <Nav.Link
                active={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className="category-pill"
              >
                {category}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <Row xs={1} md={2} lg={3} className="g-4">
            {courses.map((course) => (
              <Col key={course.id}>
                <CourseCard course={course} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </>
  );
};

export default Courses;
