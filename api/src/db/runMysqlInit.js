import dotenv from 'dotenv';
import { initMysqlTables } from './mysqlInit.js';
import { testMysqlConnection } from '../config/mysql.js';

dotenv.config();

const run = async () => {
  await testMysqlConnection();
  await initMysqlTables();
  console.log('[mysql:init] Done.');
  process.exit(0);
};

run().catch((err) => {
  console.error('[mysql:init] Failed:', err.message);
  process.exit(1);
});
