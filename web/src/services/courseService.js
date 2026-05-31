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
