import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PopularCourses from '../components/home/PopularCourses';
import CourseOffers from '../components/home/CourseOffers';
import ExternalDataCard from '../components/home/ExternalDataCard';

const Home = () => (
  <>
    <section className="hero-section text-white">
      <Container className="py-5">
        <Row className="align-items-center">
          <Col lg={7}>
            <p className="hero-eyebrow mb-2">Skill Education Platform</p>
            <h1 className="display-4 fw-bold mb-3">
              Master MEAN, MERN &amp; DevOps with AI Skills 4 You
            </h1>
            <p className="lead mb-4">
              Browse courses, register, track progress, and access role-based
              dashboards — all in one responsive learning portal.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Button as={Link} to="/courses" variant="light" size="lg">
                Explore Courses
              </Button>
              <Button as={Link} to="/registration" variant="outline-light" size="lg">
                Register Now
              </Button>
            </div>
          </Col>
          <Col lg={5} className="mt-4 mt-lg-0">
            <ExternalDataCard />
          </Col>
        </Row>
      </Container>
    </section>

    <Container className="py-5">
      <div className="section-heading mb-4">
        <h2 className="fw-bold">Popular Courses</h2>
        <p className="text-muted mb-0">
          Featured training tracks retrieved from the course catalog API.
        </p>
      </div>
      <PopularCourses />
    </Container>

    <section className="offers-section py-5">
      <Container>
        <div className="section-heading mb-4">
          <h2 className="fw-bold">Current Course Offers</h2>
          <p className="text-muted mb-0">
            Promotional offers on our most popular learning tracks.
          </p>
        </div>
        <CourseOffers />
      </Container>
    </section>

    <Container className="py-5">
      <Row className="g-4">
        <Col md={4}>
          <div className="feature-box p-4 h-100">
            <h5>Student Dashboard</h5>
            <p className="text-muted mb-0">
              Track progress, submit assignments, and consume external learning data.
            </p>
          </div>
        </Col>
        <Col md={4}>
          <div className="feature-box p-4 h-100">
            <h5>Faculty Tools</h5>
            <p className="text-muted mb-0">
              Grade assignments and monitor cohort performance in real time.
            </p>
          </div>
        </Col>
        <Col md={4}>
          <div className="feature-box p-4 h-100">
            <h5>Admin Console</h5>
            <p className="text-muted mb-0">
              Full CRUD over courses, users, and payment gateway configuration.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  </>
);

export default Home;
