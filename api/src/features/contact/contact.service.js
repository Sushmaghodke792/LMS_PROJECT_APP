import { mysqlQuery } from '../../config/mysql.js';

const SELECT_FIELDS = `id, name, designation, location, email, phone, created_at`;

export const createContactSubmission = async ({ name, designation, location, email, phone }) => {
  const result = await mysqlQuery(
    `INSERT INTO ContactUs (name, designation, location, email, phone)
     VALUES (?, ?, ?, ?, ?)`,
    [name, designation, location, email, phone]
  );

  return getContactById(result.insertId);
};

export const getAllContactSubmissions = async () => {
  return mysqlQuery(
    `SELECT ${SELECT_FIELDS} FROM ContactUs ORDER BY created_at DESC`
  );
};

export const getContactById = async (id) => {
  const rows = await mysqlQuery(
    `SELECT ${SELECT_FIELDS} FROM ContactUs WHERE id = ?`,
    [id]
  );
  return rows[0] || null;
};

export const updateContactSubmission = async (id, { name, designation, location, email, phone }) => {
  await mysqlQuery(
    `UPDATE ContactUs SET name = ?, designation = ?, location = ?, email = ?, phone = ? WHERE id = ?`,
    [name, designation, location, email, phone, id]
  );
  return getContactById(id);
};

export const deleteContactSubmission = async (id) => {
  const result = await mysqlQuery('DELETE FROM ContactUs WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
