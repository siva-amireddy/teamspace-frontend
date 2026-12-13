
import axios from 'axios';

import type {
  RegisterField,
  RegisterFieldErrors,
} from '../types/auth.types';

import type {
  ApiErrorResponse,
} from '../types/api.types';

export interface RegisterErrorDetails {
  fieldErrors: RegisterFieldErrors;
  formError: string;
}

export const getRegisterError = (
  error: unknown,
): RegisterErrorDetails => {

  const fieldErrors: RegisterFieldErrors = {};

  // Handle non-Axios errors (any javascriopt errors)
  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return {
      fieldErrors,
      formError: 'An unexpected error occurred. Please try again.',
    };
  }

  // 2. Handle errors without a backend response.
  if (!error.response) {
    let formError = 'Unable to connect to the server. Please try again.';

    switch (error.code) {
      case 'ECONNABORTED':
      case 'ETIMEDOUT':
        formError = 'The request timed out. Please try again.';
        break;

      case 'ERR_NETWORK':
        formError = 'Network error. Check your internet connection.';
        break;
    }

    return { fieldErrors, formError };
  }

  const { status, data } = error.response;

  // Handle registration validation errors (400).
  if (status === 400 && data.errors) {
    const validFields: RegisterField[] = [
      'name',
      'email',
      'password',
    ];

    validFields.forEach((field) => {
      const messages = data.errors?.[field];

      if (messages?.length) {
        fieldErrors[field] = messages.join(' ');
      }
    });

    const hasFieldErrors = Object.values(fieldErrors).some(Boolean);

    return {
      fieldErrors,
      formError: hasFieldErrors
        ? ''
        : 'Please check your registration details.',
    };
  }
  
  const message = data.message;

  return {
    fieldErrors,
    formError:
      typeof message === 'string'
        ? message
        : Array.isArray(message)
          ? message.join(' ')
          : 'Request failed. Please try again.',
  };
};
