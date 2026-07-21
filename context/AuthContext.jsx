import React, { useEffect } from "react"
import { createContext, useContext, useState } from "react"
import {
  getAccessToken,
  getRefreshToken,
  removeAccessToken,
  removeRefreshToken,
  saveAccessToken,
  saveRefreshToken,
} from "@/utils/store"
import * as authService from "@/services/authService"
import { Alert } from "react-native"

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const restoreSession = async () => {
    try {
      const accessToken = await getAccessToken()
      const refreshToken = await getRefreshToken()

      if (accessToken) {
        setIsAuthenticated(true)
      } else if (refreshToken) {
        await renewToken()
      } else {
        setIsAuthenticated(false)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    restoreSession()
  }, [])

  // helper functions
  const saveSession = async (response) => {
    const { accessToken, refreshToken } = response
    await saveAccessToken(accessToken)
    await saveRefreshToken(refreshToken)
  }

  const deleteSession = async () => {
    await removeAccessToken()
    await removeRefreshToken()
  }

  // main functions
  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials)

      if (response) {
        await saveSession(response)
        setIsAuthenticated(true)
      }
    } catch (error) {
      Alert.alert(error.message)
    }
  }

  const logout = async () => {
    try {
      const refreshToken = await getRefreshToken()

      const response = await authService.logout({ token: refreshToken })

      if (response) {
        await deleteSession()
        setIsAuthenticated(false)
      }
    } catch (error) {
      Alert.alert(error.message)
    }
  }

  const signup = async (userdata) => {
    try {
      const response = await authService.signup(userdata)

      if (response) {
        await saveSession(response)
        setIsAuthenticated(true)
      }
    } catch (error) {
      Alert.alert(error.message)
    }
  }

  const renewToken = async () => {
    try {
      const refreshToken = await getRefreshToken()

      const response = await authService.refreshToken({ token: refreshToken })

      if (response) {
        await saveSession(response)
        setIsAuthenticated(true)
      }
    } catch (error) {
      Alert.alert(error.message)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        login,
        logout,
        signup,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  return context
}

export { AuthProvider, useAuth }
