import { useEffect, useState } from 'react';
import { Accordion, Container, Spinner, Alert } from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import { getFaq } from '../services/faqService';

const FAQ = () => {
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadFaq = async () => {
      try {
        const data = await getFaq();
        setFaqData(data);
      } catch {
        setError('Unable to load FAQ from the API.');
      } finally {
        setLoading(false);
      }
    };

    loadFaq();
  }, []);

  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Answers to common questions about AI Skills 4 You."
      />
      <Container className="pb-5">
        {loading && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
          </div>
        )}
        {error && <Alert variant="danger">{error}</Alert>}
        {!loading && !error && (
          <Accordion defaultActiveKey="0" className="faq-accordion">
            {faqData.map((item, index) => (
              <Accordion.Item eventKey={String(index)} key={item.id}>
                <Accordion.Header>{item.question}</Accordion.Header>
                <Accordion.Body>{item.answer}</Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        )}
      </Container>
    </>
  );
};

export default FAQ;
