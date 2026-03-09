import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { jwtDecode } from 'jwt-decode'
import type { LoginCredentials, RegisterData, User } from '../types/auth.types'
import { authApi } from '../services/api/auth.api'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'))
  const token = ref<string | null>(localStorage.getItem('token'))
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userRole = computed(() => user.value?.role || null)
  const fullName = computed(() => 
    user.value ? `${user.value.firstName} ${user.value.lastName}` : ''
  )

  // Actions
  async function login(credentials: LoginCredentials) {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await authApi.login(credentials)
      
      if (response.data.success) {
        const { user: userData, token: authToken } = response.data.data
        
        // Save to state
        user.value = userData
        token.value = authToken
        
        // Save to localStorage
        localStorage.setItem('token', authToken)
        localStorage.setItem('user', JSON.stringify(userData))
        
        return { success: true, role: userData.role }
      }
      
      error.value = response.data.message
      return { success: false, error: response.data.message }
    } catch (err: any) {
      const message = err.response?.data?.message || 'Login failed'
      error.value = message
      return { success: false, error: message }
    } finally {
      isLoading.value = false
    }
  }

  async function register(data: RegisterData) {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await authApi.register(data)
      
      if (response.data.success) {
        const { user: userData, token: authToken } = response.data.data
        
        user.value = userData
        token.value = authToken
        
        localStorage.setItem('token', authToken)
        localStorage.setItem('user', JSON.stringify(userData))
        
        return { success: true, role: userData.role }
      }
      
      error.value = response.data.message
      return { success: false, error: response.data.message }
    } catch (err: any) {
      const message = err.response?.data?.message || 'Registration failed'
      error.value = message
      return { success: false, error: message }
    } finally {
      isLoading.value = false
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  // Check token expiration
  function checkAuth() {
    if (!token.value) return false
    
    try {
      const decoded: any = jwtDecode(token.value)
      const currentTime = Date.now() / 1000
      
      if (decoded.exp < currentTime) {
        logout()
        return false
      }
      
      return true
    } catch {
      logout()
      return false
    }
  }

  return {
    // State
    user,
    token,
    isLoading,
    error,
    
    // Getters
    isAuthenticated,
    userRole,
    fullName,
    
    // Actions
    login,
    register,
    logout,
    checkAuth,
  }
})