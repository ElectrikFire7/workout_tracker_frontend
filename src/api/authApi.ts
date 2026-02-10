import axiosInstance from './axiosConfig';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types';

export const authApi = {
	login: async (credentials: LoginRequest): Promise<AuthResponse> => {
		const response = await axiosInstance.post<AuthResponse>('/auth/login', credentials);
		return response.data;
	},

	register: async (userData: RegisterRequest): Promise<AuthResponse> => {
		const response = await axiosInstance.post<AuthResponse>('/auth/register', userData);
		return response.data;
	},
};
