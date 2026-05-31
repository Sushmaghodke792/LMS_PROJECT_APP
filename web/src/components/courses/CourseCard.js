import { Card, Badge } from 'react-bootstrap';

const CourseCard = ({ course }) => (
  <Card className="h-100 course-card shadow-sm border-0">
    <Card.Body className="d-flex flex-column">
      <div className="d-flex justify-content-between align-items-start mb-2">
        <Badge bg="primary">{course.id}</Badge>
        <Badge bg="info" text="dark">
          {course.category}
        </Badge>
      </div>
      <Card.Title>{course.title}</Card.Title>
      <Card.Text className="text-muted flex-grow-1">{course.description}</Card.Text>
      <div className="stack-tags mb-2">
        {course.stack.map((tech) => (
          <Badge key={tech} bg="light" text="dark" className="me-1 mb-1">
            {tech}
          </Badge>
        ))}
      </div>
      {course.offer && (
        <Card.Text className="small text-success fw-semibold mb-0">
          {course.offer}
        </Card.Text>
      )}
    </Card.Body>
  </Card>
);

export default CourseCard;
