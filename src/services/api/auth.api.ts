import type { AuthResponse, LoginCredentials, RegisterData } from '../../types/auth.types'
import apiClient from './client'

export const authApi = {
  login: (credentials: LoginCredentials) => 
    apiClient.post<AuthResponse>('/auth/login', credentials),
  
  register: (data: RegisterData) => 
    apiClient.post<AuthResponse>('/auth/register', data),
  
  getProfile: () => 
    apiClient.get('/auth/profile'),
  
  logout: () => 
    apiClient.post('/auth/logout')
}