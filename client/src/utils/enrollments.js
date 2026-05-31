const STORAGE_KEY = 'lms_enrollments';

export const getEnrollments = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveEnrollment = (course) => {
  const enrollments = getEnrollments();
  if (enrollments.some((entry) => entry.id === course.id)) {
    return enrollments;
  }

  const updated = [
    ...enrollments,
    {
      id: course.id,
      title: course.title,
      category: course.category,
      price: course.price || 49,
      subscribedAt: new Date().toISOString(),
      status: 'Subscribed',
    },
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const purchaseCourse = (course) => {
  const enrollments = getEnrollments();
  const updated = enrollments.map((entry) =>
    entry.id === course.id ? { ...entry, status: 'Purchased' } : entry
  );

  if (!enrollments.some((entry) => entry.id === course.id)) {
    updated.push({
      id: course.id,
      title: course.title,
      category: course.category,
      price: course.price || 49,
      subscribedAt: new Date().toISOString(),
      status: 'Purchased',
    });
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};
