import { useCallback, useEffect, useState } from 'react';
import { Card, Badge, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import {
  fetchContacts,
  updateContact,
  deleteContact,
} from '../../services/contactService';
import ContactUsCrudTable from './ContactUsCrudTable';
import ContactUsEditModal from './ContactUsEditModal';

/**
 * Admin-only Contact Us CRUD panel (contact-us-crud.mdc).
 * Renders on /dashboard/admin — requires admin role + JWT for API calls.
 */
const ContactUsCrudPanel = ({ onMessage }) => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [editingContact, setEditingContact] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadContacts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchContacts();
      setContacts(data.items || []);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        setError('Admin access required. Sign in as ADM001 to manage contact submissions.');
      } else {
        setError(
          err.response?.data?.error ||
            'Failed to load contact submissions. Check MySQL (lms_portal.ContactUs) and API.'
        );
      }
      setContacts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      loadContacts();
    } else {
      setLoading(false);
      setError('Only administrators can view Contact Us submissions.');
    }
  }, [user?.role, loadContacts]);

  const handleSave = async (id, payload) => {
    setSaving(true);
    try {
      await updateContact(id, payload);
      onMessage?.('Contact submission updated successfully.');
      await loadContacts();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact submission? This cannot be undone.')) return;

    setDeletingId(id);
    try {
      await deleteContact(id);
      onMessage?.('Contact submission deleted.');
      await loadContacts();
    } catch (err) {
      onMessage?.(err.response?.data?.error || 'Failed to delete contact.', 'danger');
    } finally {
      setDeletingId(null);
    }
  };

  if (user?.role !== 'admin') {
    return (
      <Alert variant="warning" className="mb-4">
        Contact Us management is available to administrators only.
      </Alert>
    );
  }

  return (
    <>
      <Card className="border-0 shadow-sm mb-4 contact-crud-panel">
        <Card.Header className="bg-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3">
          <div>
            <span className="fw-semibold d-block">Contact Us — Submissions</span>
            <small className="text-muted">MySQL · lms_portal.ContactUs</small>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Badge bg="primary" pill>
              {loading ? '…' : contacts.length} record{contacts.length !== 1 ? 's' : ''}
            </Badge>
            <Button
              size="sm"
              variant="outline-secondary"
              onClick={loadContacts}
              disabled={loading}
              aria-label="Refresh contact submissions"
            >
              {loading ? 'Refreshing…' : 'Refresh'}
            </Button>
          </div>
        </Card.Header>
        <Card.Body className="p-0">
          <ContactUsCrudTable
            items={contacts}
            loading={loading}
            error={error}
            onEdit={setEditingContact}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </Card.Body>
      </Card>

      <ContactUsEditModal
        contact={editingContact}
        show={Boolean(editingContact)}
        onHide={() => setEditingContact(null)}
        onSave={handleSave}
        loading={saving}
      />
    </>
  );
};

export default ContactUsCrudPanel;
