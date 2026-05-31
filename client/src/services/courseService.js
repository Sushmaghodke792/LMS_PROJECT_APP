import api from './api';

export const getCourses = async (category) => {
  const params = category && category !== 'All' ? { category } : {};
  const response = await api.get('/courses', { params });
  return response.data;
};

export const getFeaturedCourses = async () => {
  const courses = await getCourses();
  return courses.filter((course) => course.featured);
};

export const getCoursesByCategory = async (category) => {
  return getCourses(category);
};

export const createCourse = async (course) => {
  const response = await api.post('/courses', course);
  return response.data;
};

export const deleteCourse = async (id) => {
  const response = await api.delete(`/courses/${id}`);
  return response.data;
};
