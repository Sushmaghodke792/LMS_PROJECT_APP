import * as coursesService from './courses.service.js';

export const listCourses = async (req, res) => {
  try {
    const { category } = req.query;
    const courses = await coursesService.getCoursesByCategory(category);
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch courses', details: err.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const course = await coursesService.createCourse(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create course', details: err.message });
  }
};

export const removeCourse = async (req, res) => {
  try {
    const course = await coursesService.deleteCourse(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json({ message: 'Course deleted', id: course.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete course', details: err.message });
  }
};
