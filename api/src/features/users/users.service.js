import { mysqlQuery } from '../../config/mysql.js';

export const getAllUsers = async () => {
  return mysqlQuery(
    'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC'
  );
};

export const getUserById = async (id) => {
  const rows = await mysqlQuery(
    'SELECT id, name, email, created_at FROM users WHERE id = ?',
    [id]
  );
  return rows[0] || null;
};

export const createUser = async ({ name, email }) => {
  const result = await mysqlQuery(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email]
  );
  return getUserById(result.insertId);
};

export const updateUser = async (id, { name, email }) => {
  await mysqlQuery('UPDATE users SET name = ?, email = ? WHERE id = ?', [
    name,
    email,
    id,
  ]);
  return getUserById(id);
};

export const deleteUser = async (id) => {
  const result = await mysqlQuery('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
