import { AppError } from '../../middleware/errorHandler.js';
import * as contactService from './contact.service.js';

export const validateContactBody = (body) => {
  const { name, designation, location, email, phone } = body;
  const errors = [];

  if (!name?.trim()) errors.push('Name is required.');
  if (!designation?.trim()) errors.push('Designation is required.');
  if (!location?.trim()) errors.push('Location is required.');
  if (!email?.trim()) errors.push('Email is required.');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format.');
  if (!phone?.trim()) errors.push('Phone is required.');

  if (errors.length) throw new AppError(errors.join(' '), 400);
};

export const submitContact = async (req, res) => {
  validateContactBody(req.body);

  const record = await contactService.createContactSubmission({
    name: req.body.name.trim(),
    designation: req.body.designation.trim(),
    location: req.body.location.trim(),
    email: req.body.email.trim(),
    phone: req.body.phone.trim(),
  });

  res.status(201).json({
    message: 'Contact submission saved successfully.',
    data: record,
  });
};

export const listContacts = async (_req, res) => {
  const items = await contactService.getAllContactSubmissions();
  res.json({ count: items.length, items });
};

export const getContact = async (req, res) => {
  const id = Number(req.params.id);
  if (!id) throw new AppError('Invalid contact id.', 400);

  const record = await contactService.getContactById(id);
  if (!record) throw new AppError('Contact record not found.', 404);

  res.json({ data: record });
};

export const updateContact = async (req, res) => {
  const id = Number(req.params.id);
  if (!id) throw new AppError('Invalid contact id.', 400);

  validateContactBody(req.body);

  const existing = await contactService.getContactById(id);
  if (!existing) throw new AppError('Contact record not found.', 404);

  const record = await contactService.updateContactSubmission(id, {
    name: req.body.name.trim(),
    designation: req.body.designation.trim(),
    location: req.body.location.trim(),
    email: req.body.email.trim(),
    phone: req.body.phone.trim(),
  });

  res.json({ message: 'Contact updated successfully.', data: record });
};

export const deleteContact = async (req, res) => {
  const id = Number(req.params.id);
  if (!id) throw new AppError('Invalid contact id.', 400);

  const deleted = await contactService.deleteContactSubmission(id);
  if (!deleted) throw new AppError('Contact record not found.', 404);

  res.json({ message: 'Contact deleted successfully.' });
};
