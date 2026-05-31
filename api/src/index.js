import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import coursesRoutes from './features/courses/courses.routes.js';
import authRoutes from './features/auth/auth.routes.js';
import faqRoutes from './features/faq/faq.routes.js';
import externalDataRoutes from './features/external-data/external-data.routes.js';
import contactRoutes from './features/contact/contact.routes.js';
import usersRoutes from './features/users/users.routes.js';
import { initMysqlTables } from './db/mysqlInit.js';
import { testMysqlConnection } from './config/mysql.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  })
);
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  let mysql = false;
  try {
    mysql = await testMysqlConnection();
  } catch (err) {
    console.warn('[health] MySQL unavailable:', err.message);
  }

  res.json({
    status: 'ok',
    service: 'lms-api',
    mysql,
    database: process.env.DB_NAME || 'lms_portal',
  });
});

app.use('/api/courses', coursesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/faq', faqRoutes);
app.use('/api/external-data', externalDataRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/users', usersRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);

const startServer = async () => {
  try {
    await initMysqlTables();
  } catch (err) {
    console.warn(
      '[mysql] Could not initialize tables. Ensure MySQL is running and lms_portal exists:',
      err.message
    );
  }

  app.listen(PORT, () => {
    console.log(`LMS API running on http://localhost:${PORT}`);
    console.log(`MySQL database: ${process.env.DB_NAME || 'lms_portal'}`);
  });
};

startServer();
