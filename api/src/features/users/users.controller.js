import { AppError } from '../../middleware/errorHandler.js';
import * as usersService from './users.service.js';

const validateUserBody = (body, { requireAll = true } = {}) => {
  const { name, email } = body;
  const errors = [];

  if (requireAll || name !== undefined) {
    if (!name?.trim()) errors.push('Name is required.');
    else if (name.trim().length > 100) errors.push('Name must be 100 characters or less.');
  }

  if (requireAll || email !== undefined) {
    if (!email?.trim()) errors.push('Email is required.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format.');
    else if (email.trim().length > 100) errors.push('Email must be 100 characters or less.');
  }

  if (errors.length) throw new AppError(errors.join(' '), 400);
};

export const listUsers = async (_req, res) => {
  const users = await usersService.getAllUsers();
  res.json({ count: users.length, users });
};

export const createUser = async (req, res) => {
  validateUserBody(req.body);

  try {
    const user = await usersService.createUser({
      name: req.body.name.trim(),
      email: req.body.email.trim(),
    });
    res.status(201).json({ message: 'User created.', user });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      throw new AppError('Email already exists.', 409);
    }
    throw err;
  }
};

export const updateUser = async (req, res) => {
  const id = Number(req.params.id);
  if (!id) throw new AppError('Invalid user id.', 400);

  validateUserBody(req.body);

  const existing = await usersService.getUserById(id);
  if (!existing) throw new AppError('User not found.', 404);

  try {
    const user = await usersService.updateUser(id, {
      name: req.body.name.trim(),
      email: req.body.email.trim(),
    });
    res.json({ message: 'User updated.', user });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      throw new AppError('Email already exists.', 409);
    }
    throw err;
  }
};

export const deleteUser = async (req, res) => {
  const id = Number(req.params.id);
  if (!id) throw new AppError('Invalid user id.', 400);

  const deleted = await usersService.deleteUser(id);
  if (!deleted) throw new AppError('User not found.', 404);

  res.json({ message: 'User deleted.' });
};
