export interface RegisterValidationErrors {
  name?: string[];
  email?: string[];
  password?: string[];
}

export interface ApiErrorResponse {
  statusCode?: number;
  message?: string | string[];
  error?: string;
  errors?: RegisterValidationErrors;
}