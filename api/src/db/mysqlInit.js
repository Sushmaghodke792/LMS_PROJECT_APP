import { mysqlQuery } from '../config/mysql.js';

const INIT_SQL = [
  `CREATE TABLE IF NOT EXISTS ContactUs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    location VARCHAR(150) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_users_email (email)
  )`,
];

export const initMysqlTables = async () => {
  for (const sql of INIT_SQL) {
    await mysqlQuery(sql);
  }
  console.log('[mysql] Tables verified: ContactUs, users');
};
