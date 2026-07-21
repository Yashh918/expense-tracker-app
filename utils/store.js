import * as SecureStore from "expo-secure-store"
import { Platform } from "react-native"

const ACCESS_TOKEN_KEY = "accessToken"
const REFRESH_TOKEN_KEY = "refreshToken"

const isWeb = () => {
  return Platform.OS === "web"
}

const saveAccessToken = async (token) => {
  if (isWeb()) {
    return localStorage.setItem(ACCESS_TOKEN_KEY, token)
  }
  return await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token)
}

const getAccessToken = async () => {
  if (isWeb()) {
    return localStorage.getItem(ACCESS_TOKEN_KEY)
  }
  return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY)
}

const removeAccessToken = async () => {
  if (isWeb()) {
    return localStorage.removeItem(ACCESS_TOKEN_KEY)
  }
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY)
}

const saveRefreshToken = async (token) => {
  if (isWeb()) {
    return localStorage.setItem(REFRESH_TOKEN_KEY, token)
  }
  await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token)
}

const getRefreshToken = async () => {
  if (isWeb()) {
    return localStorage.getItem(REFRESH_TOKEN_KEY, token)
  }
  return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY)
}

const removeRefreshToken = async () => {
  if (isWeb()) {
    return localStorage.removeItem(REFRESH_TOKEN_KEY)
  }
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY)
}

export { saveAccessToken, getAccessToken, removeAccessToken, saveRefreshToken, getRefreshToken, removeRefreshToken }
