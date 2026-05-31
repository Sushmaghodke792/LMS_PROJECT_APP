import { Table, Button, Badge, Spinner, Alert } from 'react-bootstrap';

const formatDate = (value) => {
  if (!value) return '—';
  return new Date(value).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

const formatTelHref = (phone) => {
  if (!phone) return '';
  const digits = String(phone).replace(/[^\d+]/g, '');
  return `tel:${digits}`;
};

const ContactUsCrudTable = ({
  items,
  loading,
  error,
  onEdit,
  onDelete,
  deletingId,
}) => {
  if (loading) {
    return (
      <div className="text-center py-5" role="status" aria-live="polite">
        <Spinner animation="border" variant="primary" size="sm" />
        <span className="ms-2 text-muted">Loading contact submissions…</span>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger" className="m-3 mb-0">{error}</Alert>;
  }

  if (!items.length) {
    return (
      <Alert variant="info" className="m-3 mb-0">
        No contact submissions yet. Entries appear here when users submit the{' '}
        <strong>Contact Us</strong> form at <code>/contact</code>.
      </Alert>
    );
  }

  return (
    <div className="table-responsive contact-crud-table-wrap">
      <Table
        striped
        hover
        className="mb-0 contact-crud-table align-middle"
        aria-label="Contact Us submissions"
      >
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col" className="d-none d-md-table-cell">Designation</th>
            <th scope="col" className="d-none d-lg-table-cell">Location</th>
            <th scope="col">Email</th>
            <th scope="col" className="d-none d-sm-table-cell">Phone</th>
            <th scope="col" className="d-none d-xl-table-cell">Submitted</th>
            <th scope="col" className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((row) => (
            <tr key={row.id}>
              <td data-label="ID">
                <Badge bg="secondary">#{row.id}</Badge>
              </td>
              <td data-label="Name" className="fw-medium">
                <div>{row.name}</div>
                <small className="text-muted d-md-none">{row.designation}</small>
              </td>
              <td data-label="Designation" className="d-none d-md-table-cell">
                {row.designation}
              </td>
              <td data-label="Location" className="d-none d-lg-table-cell">
                {row.location}
              </td>
              <td data-label="Email">
                <a
                  href={`mailto:${encodeURIComponent(row.email)}`}
                  className="contact-email-link"
                  title={`Send email to ${row.name}`}
                >
                  {row.email}
                </a>
              </td>
              <td data-label="Phone" className="d-none d-sm-table-cell">
                <a
                  href={formatTelHref(row.phone)}
                  className="contact-phone-link"
                  title={`Call ${row.name}`}
                >
                  {row.phone}
                </a>
              </td>
              <td
                data-label="Submitted"
                className="small text-muted text-nowrap d-none d-xl-table-cell"
              >
                {formatDate(row.created_at)}
              </td>
              <td data-label="Actions" className="text-end text-nowrap">
                <Button
                  size="sm"
                  variant="outline-primary"
                  className="me-1 mb-1"
                  onClick={() => onEdit(row)}
                  aria-label={`Edit contact ${row.name}`}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="outline-danger"
                  className="mb-1"
                  onClick={() => onDelete(row.id)}
                  disabled={deletingId === row.id}
                  aria-label={`Delete contact ${row.name}`}
                >
                  {deletingId === row.id ? 'Deleting…' : 'Delete'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default ContactUsCrudTable;
