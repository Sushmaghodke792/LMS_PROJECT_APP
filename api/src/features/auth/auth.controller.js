import * as authService from './auth.service.js';

export const login = async (req, res) => {
  try {
    const { userId, password } = req.body;

    if (!userId || !password) {
      return res.status(400).json({ error: 'User ID and password are required' });
    }

    const result = await authService.loginUser(userId, password);

    if (!result) {
      return res.status(401).json({ error: 'Invalid User ID or password' });
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Login failed', details: err.message });
  }
};

export const register = async (req, res) => {
  try {
    const { firstName, lastName, email, userType } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    if (userType && !['student', 'faculty', 'admin'].includes(userType)) {
      return res.status(400).json({ error: 'Invalid user type selected.' });
    }

    const result = await authService.registerUser(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message || 'Registration failed' });
  }
};

export const listUsers = async (req, res) => {
  try {
    const users = await authService.getAllUsers(req.user.role);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users', details: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const user = await authService.createManagedUser(req.user.role, req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(403).json({ error: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await authService.updateManagedUser(req.user.role, req.params.id, req.body);
    res.json(user);
  } catch (err) {
    res.status(403).json({ error: err.message });
  }
};
