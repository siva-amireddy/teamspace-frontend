
import type {
  RegisterRequest,
  RegisterFieldErrors,
} from '../types/auth.types';

export const validateRegisterForm = (
  formData: RegisterRequest,
): RegisterFieldErrors => {

  const errors: RegisterFieldErrors = {};

  if (!formData.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (formData.name.length > 100) {
    errors.name = 'Name cannot exceed 100 characters.';
  }

  // Email validation
  if (!formData.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (formData.email.length > 255) {
    errors.email = 'Email cannot exceed 255 characters.';
  }

  // Password validation
  if (!formData.password) {
    errors.password = 'Please enter your password.';
  } else if (formData.password.length < 8) {
    errors.password = 'Password must contain at least 8 characters.';
  } else if (formData.password.length > 72) {
    errors.password = 'Password cannot exceed 72 characters.';
  }

  return errors;
};
