import { DEMO_USERS } from './demoUsers.js';

let nextId = DEMO_USERS.length + 1;
let users = DEMO_USERS.map((user, index) => ({
  id: index + 1,
  userId: user.userId,
  password: user.password,
  name: user.name,
  role: user.role,
  email: user.email,
  status: 'Active',
}));

export const getUsers = () => users.map(({ password, ...user }) => user);

export const getUsersByRole = (role) =>
  getUsers().filter((user) => !role || user.role === role);

export const findUserByCredentials = (userId, password) =>
  users.find((user) => user.userId === userId && user.password === password);

export const findUserById = (id) => {
  const user = users.find((entry) => entry.id === Number(id));
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

export const createUser = ({ userId, password, name, role, email }) => {
  const existing = users.find((user) => user.userId === userId);
  if (existing) {
    throw new Error('User ID already exists');
  }

  const newUser = {
    id: nextId++,
    userId,
    password,
    name,
    role,
    email,
    status: 'Active',
  };

  users.push(newUser);
  const { password: _, ...safeUser } = newUser;
  return safeUser;
};

export const updateUser = (id, updates) => {
  const index = users.findIndex((user) => user.id === Number(id));
  if (index === -1) return null;

  users[index] = { ...users[index], ...updates, id: users[index].id };
  const { password, ...safeUser } = users[index];
  return safeUser;
};

export const canManageRole = (requesterRole, targetRole) => {
  if (requesterRole === 'admin') {
    return targetRole === 'student' || targetRole === 'faculty';
  }

  if (requesterRole === 'faculty') {
    return targetRole === 'student';
  }

  return false;
};
