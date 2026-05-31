const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s().-]{10,}$/;

export const CONTACT_INITIAL_VALUES = {
  name: '',
  designation: '',
  location: '',
  email: '',
  phone: '',
};

export const validateContactField = (name, value) => {
  const trimmed = String(value ?? '').trim();

  switch (name) {
    case 'name':
      if (!trimmed) return 'Name is required.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) return 'Name contains invalid characters.';
      return '';

    case 'designation':
      if (!trimmed) return 'Designation is required.';
      if (trimmed.length < 2) return 'Designation must be at least 2 characters.';
      return '';

    case 'location':
      if (!trimmed) return 'Location is required.';
      if (trimmed.length < 2) return 'Location must be at least 2 characters.';
      return '';

    case 'email':
      if (!trimmed) return 'Email is required.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
      return '';

    case 'phone': {
      if (!trimmed) return 'Phone is required.';
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10) return 'Phone must include at least 10 digits.';
      if (!PHONE_REGEX.test(trimmed)) return 'Enter a valid phone number.';
      return '';
    }

    default:
      return '';
  }
};

export const validateContactForm = (values) => {
  const errors = {};
  Object.keys(CONTACT_INITIAL_VALUES).forEach((key) => {
    const message = validateContactField(key, values[key]);
    if (message) errors[key] = message;
  });
  return errors;
};
