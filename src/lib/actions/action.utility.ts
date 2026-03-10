import { ApiError } from '../api/api.error';
import { ErrorActionResult } from './action.type';

export const formatActionError = (error: unknown): ErrorActionResult => {
  if (error instanceof ApiError) {
    return { success: false, message: error.message, code: error.code };
  }
  return {
    success: false,
    message: 'Internal server',
    code: 'INVALID_SERVER_ERROR',
  };
};
