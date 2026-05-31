export const DEMO_USERS = [
  {
    userId: 'STU001',
    password: 'student123',
    role: 'student',
    name: 'Alex Student',
    email: 'stu001@lms.com',
  },
  {
    userId: 'STU002',
    password: 'student123',
    role: 'student',
    name: 'Sam Learner',
    email: 'stu002@lms.com',
  },
  {
    userId: 'STU003',
    password: 'student123',
    role: 'student',
    name: 'Jordan Dev',
    email: 'stu003@lms.com',
  },
  {
    userId: 'STU004',
    password: 'student123',
    role: 'student',
    name: 'Priya Sharma',
    email: 'stu004@lms.com',
  },
  {
    userId: 'STU005',
    password: 'student123',
    role: 'student',
    name: 'Mike Chen',
    email: 'stu005@lms.com',
  },
  {
    userId: 'STU006',
    password: 'student123',
    role: 'student',
    name: 'Emily Brown',
    email: 'stu006@lms.com',
  },
  {
    userId: 'FAC001',
    password: 'faculty123',
    role: 'faculty',
    name: 'Dr. Jane Faculty',
    email: 'fac001@lms.com',
  },
  {
    userId: 'ADM001',
    password: 'admin123',
    role: 'admin',
    name: 'System Admin',
    email: 'adm001@lms.com',
  },
];

export const DEFAULT_PASSWORDS = {
  student: 'student123',
  faculty: 'faculty123',
  admin: 'admin123',
};

export const findDemoUser = (userId, password) =>
  DEMO_USERS.find((user) => user.userId === userId && user.password === password);
