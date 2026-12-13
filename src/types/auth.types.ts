// Registration request
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// Successful registration response
export interface RegisterResponse {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
}

export type RegisterField = keyof RegisterRequest;

// Successful registration response
export interface RegisterFieldErrors {
  name?: string;
  email?: string;
  password?: string;
}
