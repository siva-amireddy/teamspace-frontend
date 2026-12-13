import apiClient from '../api/api-client';

import type {
  RegisterRequest,
  RegisterResponse,
} from '../types/auth.types';

export const registerUser = async (
 registerRequest: RegisterRequest,
): Promise<RegisterResponse> => {

  const response = await apiClient.post<RegisterResponse>(
    '/auth/register',
    registerRequest,
  );

  return response.data;
};