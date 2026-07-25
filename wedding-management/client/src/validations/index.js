/**
 * Validates email format
 */
export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Validates password strength (min 6 chars)
 */
export const validatePassword = (password) => {
  return password && password.length >= 6;
};

/**
 * Validates phone number (optional, 10 digits)
 */
export const validatePhone = (phone) => {
  if (!phone) return true; // phone is optional
  return /^[0-9]{10}$/.test(phone);
};

/**
 * Validates register form fields
 * Returns { valid: boolean, errors: object }
 */
export const validateRegisterForm = ({ name, email, password, confirmPassword, role, specialization }) => {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters';
  }

  if (!email || !validateEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!password || !validatePassword(password)) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  if (!role) {
    errors.role = 'Please select a role';
  }

  if (role === 'artist' && !specialization) {
    errors.specialization = 'Please select your specialization';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validates login form fields
 * Returns { valid: boolean, errors: object }
 */
export const validateLoginForm = ({ email, password }) => {
  const errors = {};

  if (!email || !validateEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!password) {
    errors.password = 'Password is required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};
