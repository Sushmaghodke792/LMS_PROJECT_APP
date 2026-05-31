import { query } from '../../config/db.js';
import { FALLBACK_COURSES } from '../../data/fallbackData.js';

let memoryCourses = [...FALLBACK_COURSES];

export const getAllCourses = async () => {
  try {
    const result = await query(
      'SELECT id, title, category, description, stack, featured, offer FROM courses ORDER BY id'
    );
    return result.rows;
  } catch (err) {
    console.warn('[courses] Database unavailable, using fallback data:', err.message);
    return memoryCourses;
  }
};

export const getCoursesByCategory = async (category) => {
  const courses = await getAllCourses();

  if (!category || category === 'All') {
    return courses;
  }

  return courses.filter((course) => course.category === category);
};

export const createCourse = async (course) => {
  try {
    const result = await query(
      `INSERT INTO courses (id, title, category, description, stack, featured, offer)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, title, category, description, stack, featured, offer`,
      [
        course.id,
        course.title,
        course.category,
        course.description || '',
        course.stack,
        course.featured ?? false,
        course.offer ?? null,
      ]
    );
    return result.rows[0];
  } catch (err) {
    const newCourse = {
      id: course.id,
      title: course.title,
      category: course.category,
      description: course.description || '',
      stack: course.stack,
      featured: course.featured ?? false,
      offer: course.offer ?? null,
    };
    memoryCourses.push(newCourse);
    console.warn('[courses] Saved to memory fallback:', err.message);
    return newCourse;
  }
};

export const deleteCourse = async (id) => {
  try {
    const result = await query('DELETE FROM courses WHERE id = $1 RETURNING id', [id]);
    return result.rows[0];
  } catch (err) {
    memoryCourses = memoryCourses.filter((course) => course.id !== id);
    console.warn('[courses] Deleted from memory fallback:', err.message);
    return { id };
  }
};
