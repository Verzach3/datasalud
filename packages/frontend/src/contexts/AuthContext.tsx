import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  patientId: string
  avatar?: string
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  insurance: {
    provider: string
    memberId: string
    groupNumber: string
  }
  preferences: {
    language: string
    notifications: {
      email: boolean
      sms: boolean
      push: boolean
    }
    appointmentReminders: boolean
  }
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  updatePreferences: (preferences: Partial<User['preferences']>) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

// Mock user data for simulation
const mockUser: User = {
  id: 'user-001',
  firstName: 'Anthony',
  lastName: 'Gonzalez',
  email: 'anthony.gonzalez@email.com',
  phone: '(555) 123-4567',
  dateOfBirth: '1985-03-15',
  patientId: 'DS-2024-0847',
  address: {
    street: '123 Health Street',
    city: 'Miami',
    state: 'FL',
    zip: '33101',
  },
  emergencyContact: {
    name: 'Maria Gonzalez',
    relationship: 'Spouse',
    phone: '(555) 987-6543',
  },
  insurance: {
    provider: 'BlueCross BlueShield',
    memberId: 'XYZ123456789',
    groupNumber: 'GRP-987654',
  },
  preferences: {
    language: 'English',
    notifications: {
      email: true,
      sms: true,
      push: false,
    },
    appointmentReminders: true,
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser) // Start logged in for demo
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    // For demo, accept any non-empty credentials
    if (username && password) {
      setUser(mockUser)
      setIsLoading(false)
      return true
    }
    
    setIsLoading(false)
    return false
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null))
  }, [])

  const updatePreferences = useCallback((preferences: Partial<User['preferences']>) => {
    setUser((prev) =>
      prev
        ? {
            ...prev,
            preferences: { ...prev.preferences, ...preferences },
          }
        : null
    )
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        updateUser,
        updatePreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

