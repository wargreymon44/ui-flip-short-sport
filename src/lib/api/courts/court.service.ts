import { api } from '../client';

export interface Court {
  courtId: string;
  courtType: string;
  pricePerHour: number;
  images: string;
  averagePoints: number;
  description: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  path: string;
  timestamp: string;
}

const court = () => api.get<ApiResponse<Court[]>>('/court');

const courtDetail = (courtId: string) =>
  api.get<ApiResponse<Court>>(`/court/detail/${courtId}`);

export const courtService = { court, courtDetail };
