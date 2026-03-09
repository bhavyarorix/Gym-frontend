export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  role: 'ADMIN' | 'TRAINER' | 'MEMBER'
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  firstName: string
  lastName: string
  email: string
  password: string
  phone?: string
  role?: 'MEMBER' | 'TRAINER'
  // Trainer specific
  specialization?: string
  qualifications?: string
  experienceYears?: number
  hourlyRate?: number
  // Member specific
  dateOfBirth?: string
  fitnessGoals?: string
  emergencyContact?: string
}

export interface AuthResponse {
  success: boolean
  message: string
  data: {
    user: User
    token: string
  }
}

export interface ApiError {
  success: false
  message: string
  error: string
}