import bcrypt from 'bcryptjs';
import { query } from '../../config/db.js';
import { signToken } from '../../middleware/auth.js';
import { DEMO_USERS, findDemoUser, DEFAULT_PASSWORDS } from '../../data/demoUsers.js';
import * as userStore from '../../data/userStore.js';

const buildAuthResponse = (user) => {
  const token = signToken({ userId: user.userId, role: user.role, name: user.name });
  return {
    token,
    user: { userId: user.userId, role: user.role, name: user.name },
  };
};

const loginWithFallback = (userId, password) => {
  const storeUser = userStore.findUserByCredentials(userId, password);
  if (storeUser) {
    return buildAuthResponse(storeUser);
  }

  const demoUser = findDemoUser(userId, password);
  if (!demoUser) return null;

  return buildAuthResponse(demoUser);
};

export const loginUser = async (userId, password) => {
  try {
    const result = await query(
      'SELECT user_id, password_hash, name, role FROM users WHERE user_id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return loginWithFallback(userId, password);
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return null;

    return buildAuthResponse({
      userId: user.user_id,
      role: user.role,
      name: user.name,
    });
  } catch {
    return loginWithFallback(userId, password);
  }
};

export const registerUser = async ({
  firstName,
  lastName,
  email,
  phone,
  courseInterest,
  userType,
  password,
  userId,
}) => {
  const role = userType || 'student';

  if (!['student', 'faculty', 'admin'].includes(role)) {
    throw new Error('Invalid user type selected.');
  }

  const prefixMap = { student: 'STU', faculty: 'FAC', admin: 'ADM' };
  const generatedId = `${prefixMap[role]}${String(Date.now()).slice(-4)}`;
  const finalUserId = userId?.trim().toUpperCase() || generatedId;
  const name = `${firstName} ${lastName}`;
  const userPassword = password || DEFAULT_PASSWORDS[role];

  try {
    const passwordHash = await bcrypt.hash(userPassword, 10);
    const result = await query(
      `INSERT INTO users (user_id, password_hash, name, role, email)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id) DO UPDATE SET
         name = EXCLUDED.name,
         role = EXCLUDED.role,
         email = EXCLUDED.email,
         password_hash = EXCLUDED.password_hash
       RETURNING user_id, name, role`,
      [finalUserId, passwordHash, name, role, email]
    );

    const user = result.rows[0];
    return {
      ...buildAuthResponse({ userId: user.user_id, role: user.role, name: user.name }),
      courseInterest,
      phone,
    };
  } catch {
    const created = userStore.createUser({
      userId: finalUserId,
      password: userPassword,
      name,
      role,
      email,
    });

    return {
      ...buildAuthResponse(created),
      courseInterest,
      phone,
    };
  }
};

export const getAllUsers = async (requesterRole) => {
  try {
    const result = await query(
      'SELECT id, user_id, name, role, email, created_at FROM users ORDER BY id'
    );
    const rows = result.rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      name: row.name,
      role: row.role,
      email: row.email,
      status: 'Active',
    }));

    if (requesterRole === 'faculty') {
      return rows.filter((user) => user.role === 'student');
    }

    return rows;
  } catch {
    if (requesterRole === 'faculty') {
      return userStore.getUsersByRole('student');
    }
    return userStore.getUsers();
  }
};

export const createManagedUser = async (requesterRole, payload) => {
  const { userId, name, role, email, password } = payload;

  if (!userStore.canManageRole(requesterRole, role)) {
    throw new Error('You do not have permission to create this user type.');
  }

  try {
    const passwordHash = await bcrypt.hash(password || 'student123', 10);
    const result = await query(
      `INSERT INTO users (user_id, password_hash, name, role, email)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, user_id, name, role, email`,
      [userId, passwordHash, name, role, email]
    );

    const user = result.rows[0];
    return {
      id: user.id,
      userId: user.user_id,
      name: user.name,
      role: user.role,
      email: user.email,
      status: 'Active',
    };
  } catch {
    return userStore.createUser({
      userId,
      name,
      role,
      email,
      password: password || 'student123',
    });
  }
};

export const updateManagedUser = async (requesterRole, id, payload) => {
  const existing = userStore.findUserById(id);

  if (!existing) {
    throw new Error('User not found');
  }

  if (existing.role === 'admin') {
    throw new Error('Admin accounts cannot be modified.');
  }

  if (!userStore.canManageRole(requesterRole, payload.role || existing.role, 'update')) {
    throw new Error('You do not have permission to edit this user.');
  }

  if (requesterRole === 'faculty' && existing.role !== 'student') {
    throw new Error('Faculty can only edit student accounts.');
  }

  try {
    const result = await query(
      `UPDATE users SET name = COALESCE($1, name), role = COALESCE($2, role), email = COALESCE($3, email)
       WHERE id = $4 RETURNING id, user_id, name, role, email`,
      [payload.name, payload.role, payload.email, id]
    );

    if (result.rows.length === 0) {
      throw new Error('DB update failed');
    }

    const user = result.rows[0];
    return {
      id: user.id,
      userId: user.user_id,
      name: user.name,
      role: user.role,
      email: user.email,
      status: 'Active',
    };
  } catch {
    return userStore.updateUser(id, payload);
  }
};
