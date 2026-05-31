import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/registration', label: 'Registration' },
  { to: '/external-data', label: 'External Data' },
  { to: '/faq', label: 'FAQ' },
  { to: '/subscription', label: 'Subscription' },
  { to: '/contact', label: 'Contact' },
  { to: '/users', label: 'Users' },
];

const dashboardPaths = {
  student: '/dashboard/student',
  faculty: '/dashboard/faculty',
  admin: '/dashboard/admin',
};

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const handleLogout = () => {
    logout();
    setExpanded(false);
    navigate('/');
  };

  return (
    <Navbar
      expand="lg"
      className="lms-navbar shadow-sm sticky-top"
      expanded={expanded}
      onToggle={setExpanded}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold brand-text">
          AI Skills 4 You
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-1">
            {navLinks.map((link) => (
              <Nav.Link
                key={link.to}
                as={NavLink}
                to={link.to}
                end={link.end}
                className="nav-link-custom"
                onClick={() => setExpanded(false)}
              >
                {link.label}
              </Nav.Link>
            ))}
            {isAuthenticated ? (
              <>
                <Nav.Link
                  as={NavLink}
                  to={dashboardPaths[user.role]}
                  className="nav-link-custom"
                  onClick={() => setExpanded(false)}
                >
                  Dashboard
                </Nav.Link>
                <Button
                  variant="outline-light"
                  size="sm"
                  className="ms-lg-2 mt-2 mt-lg-0"
                  onClick={handleLogout}
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <Nav.Link
                as={NavLink}
                to="/sign-in"
                className="nav-link-custom sign-in-link"
                onClick={() => setExpanded(false)}
              >
                Sign In
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
