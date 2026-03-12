import { api } from '../client';

export interface Court {
  courtId: string;
  courtType: string;
  pricePerHour: number;
  images: string;
  averagePoints: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

const court = () => api.get<ApiResponse<Court[]>>('/court');

export const courtService = { court };
