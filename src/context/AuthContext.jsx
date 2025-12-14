"use client"

import { createContext, useState, useCallback, useEffect } from "react"

export const AuthContext = createContext()

const getStorageItem = (key) => {
  if (typeof window === "undefined") return null
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const setStorageItem = (key, value) => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage might be full or disabled
  }
}

const removeStorageItem = (key) => {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(key)
  } catch {
    // Ignore errors
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(() => getStorageItem("token"))
  const [role, setRole] = useState(() => getStorageItem("role"))

  useEffect(() => {
    // Check if token exists on mount
    const savedToken = getStorageItem("token")
    const savedRole = getStorageItem("role")
    const savedUser = getStorageItem("user")

    if (savedToken && savedUser) {
      setToken(savedToken)
      setRole(savedRole ? savedRole.toLowerCase() : null)
      try {
        setUser(JSON.parse(savedUser))
      } catch {
        // Invalid JSON, clear storage
        removeStorageItem("user")
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback((userData, authToken, userRole) => {
    const normalizedRole = userRole.toLowerCase()
    setUser(userData)
    setToken(authToken)
    setRole(normalizedRole)
    setStorageItem("token", authToken)
    setStorageItem("role", normalizedRole)
    setStorageItem("user", JSON.stringify(userData))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    setRole(null)
    removeStorageItem("token")
    removeStorageItem("role")
    removeStorageItem("user")
  }, [])

  const value = {
    user,
    token,
    role,
    loading,
    login,
    logout,
    isAuthenticated: !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
