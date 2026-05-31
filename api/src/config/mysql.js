import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'lms_portal',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.on('error', (err) => {
  console.error('[mysql] Unexpected pool error:', err);
});

export const mysqlQuery = async (sql, params = []) => {
  const [rows] = await pool.execute(sql, params);
  return rows;
};

export const testMysqlConnection = async () => {
  const rows = await mysqlQuery('SELECT 1 AS ok');
  return rows[0]?.ok === 1;
};

export default pool;
