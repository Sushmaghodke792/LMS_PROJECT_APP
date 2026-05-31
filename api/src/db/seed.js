import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import { DEMO_USERS } from '../data/demoUsers.js';
import { FALLBACK_COURSES, FALLBACK_FAQ } from '../data/fallbackData.js';

const seed = async () => {
  const client = await pool.connect();

  try {
    for (const user of DEMO_USERS) {
      const passwordHash = await bcrypt.hash(user.password, 10);
      await client.query(
        `INSERT INTO users (user_id, password_hash, name, role, email)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (user_id) DO UPDATE SET
           password_hash = EXCLUDED.password_hash,
           name = EXCLUDED.name,
           role = EXCLUDED.role,
           email = EXCLUDED.email`,
        [user.userId, passwordHash, user.name, user.role, user.email]
      );
    }

    for (const course of FALLBACK_COURSES) {
      await client.query(
        `INSERT INTO courses (id, title, category, description, stack, featured, offer)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (id) DO UPDATE SET
           title = EXCLUDED.title,
           category = EXCLUDED.category,
           description = EXCLUDED.description,
           stack = EXCLUDED.stack,
           featured = EXCLUDED.featured,
           offer = EXCLUDED.offer`,
        [
          course.id,
          course.title,
          course.category,
          course.description,
          course.stack,
          course.featured,
          course.offer,
        ]
      );
    }

    await client.query('DELETE FROM faq');

    for (const [index, item] of FALLBACK_FAQ.entries()) {
      await client.query(
        'INSERT INTO faq (question, answer, sort_order) VALUES ($1, $2, $3)',
        [item.question, item.answer, index + 1]
      );
    }

    console.log('Database seed completed.');
  } finally {
    client.release();
    await pool.end();
  }
};

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
