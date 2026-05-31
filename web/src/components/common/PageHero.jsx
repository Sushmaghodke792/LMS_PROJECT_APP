import { Container } from 'react-bootstrap';

const PageHero = ({ title, subtitle }) => (
  <section className="page-hero py-5 mb-4">
    <Container>
      <h1 className="display-5 fw-bold text-white mb-2">{title}</h1>
      {subtitle && <p className="lead text-white-50 mb-0">{subtitle}</p>}
    </Container>
  </section>
);

export default PageHero;
