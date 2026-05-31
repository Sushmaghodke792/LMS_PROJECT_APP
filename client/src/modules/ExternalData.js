import { useEffect, useMemo, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Alert,
  Form,
  Button,
  Table,
  Badge,
} from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import { fetchExternalData } from '../services/externalDataService';

const COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'website', label: 'Website' },
  { key: 'company', label: 'Company' },
  { key: 'city', label: 'City' },
  { key: 'address', label: 'Address' },
];

const EMPTY_COLUMN_FILTERS = {
  id: '',
  name: '',
  username: '',
  email: '',
  phone: '',
  website: '',
  company: '',
  city: '',
  address: '',
};

const ExternalData = () => {
  const [allRecords, setAllRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [columnFilters, setColumnFilters] = useState(EMPTY_COLUMN_FILTERS);
  const [globalColumn, setGlobalColumn] = useState('all');
  const [globalSearch, setGlobalSearch] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await fetchExternalData();
        setAllRecords(result.items);
      } catch (err) {
        setError(err.message || 'Failed to fetch external REST API data.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredRecords = useMemo(() => {
    return allRecords.filter((record) => {
      const columnMatch = COLUMNS.every((col) => {
        const filterValue = columnFilters[col.key]?.trim().toLowerCase();
        if (!filterValue) return true;

        const cellValue = String(record[col.key] ?? '').toLowerCase();
        return cellValue.includes(filterValue);
      });

      if (!columnMatch) return false;

      const searchTerm = globalSearch.trim().toLowerCase();
      if (!searchTerm) return true;

      if (globalColumn === 'all') {
        return COLUMNS.some((col) =>
          String(record[col.key] ?? '').toLowerCase().includes(searchTerm)
        );
      }

      return String(record[globalColumn] ?? '').toLowerCase().includes(searchTerm);
    });
  }, [allRecords, columnFilters, globalColumn, globalSearch]);

  const handleColumnFilterChange = (key, value) => {
    setColumnFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setColumnFilters(EMPTY_COLUMN_FILTERS);
    setGlobalColumn('all');
    setGlobalSearch('');
  };

  return (
    <>
      <PageHero
        title="External Data"
        subtitle="All user records from JSONPlaceholder API — filter by any column."
      />
      <Container className="pb-5">
        <Card className="border-0 shadow-sm mb-4">
          <Card.Body>
            <Row className="g-3 align-items-end">
              <Col md={3}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Search Column</Form.Label>
                  <Form.Select
                    value={globalColumn}
                    onChange={(e) => setGlobalColumn(e.target.value)}
                  >
                    <option value="all">All Columns</option>
                    {COLUMNS.map((col) => (
                      <option key={col.key} value={col.key}>
                        {col.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Global Search</Form.Label>
                  <Form.Control
                    placeholder="Type to search selected column or all columns..."
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Button variant="outline-secondary" className="w-100" onClick={handleClearFilters}>
                  Clear All Filters
                </Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {loading && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
          </div>
        )}
        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && (
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
              <span className="fw-semibold">External Users — All Records</span>
              <Badge bg="primary">
                Showing {filteredRecords.length} of {allRecords.length}
              </Badge>
            </Card.Header>
            <Card.Body className="p-0">
              {filteredRecords.length === 0 ? (
                <Alert variant="warning" className="m-3 mb-0">
                  No records match your filters.
                </Alert>
              ) : (
                <div className="table-responsive external-data-table-wrap">
                  <Table striped hover className="mb-0 external-data-table">
                    <thead>
                      <tr>
                        {COLUMNS.map((col) => (
                          <th key={col.key}>{col.label}</th>
                        ))}
                      </tr>
                      <tr className="column-filter-row">
                        {COLUMNS.map((col) => (
                          <th key={`filter-${col.key}`}>
                            <Form.Control
                              size="sm"
                              placeholder={`Filter ${col.label}`}
                              value={columnFilters[col.key]}
                              onChange={(e) =>
                                handleColumnFilterChange(col.key, e.target.value)
                              }
                            />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRecords.map((record) => (
                        <tr key={record.id}>
                          <td>{record.id}</td>
                          <td>{record.name}</td>
                          <td>@{record.username}</td>
                          <td>{record.email}</td>
                          <td>{record.phone}</td>
                          <td>{record.website}</td>
                          <td>{record.company}</td>
                          <td>{record.city}</td>
                          <td>{record.address}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        )}
      </Container>
    </>
  );
};

export default ExternalData;
