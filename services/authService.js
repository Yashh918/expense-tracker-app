const BASE_URL = "http://127.0.0.1:8080/api/v1"

const login = async (credentials) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    throw new Error("Login failed!")
  }

  return response.json()
}

const signup = async (userdata) => {
  const response = await fetch(`${BASE_URL}/auth/signup`, {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(userdata),
  })

  if (!response.ok) {
    throw new Error("Sign up failed!")
  }

  return response.json()
}

const refreshToken = async (token) => {
  const response = await fetch(`${BASE_URL}/auth/refreshToken`, {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(token),
  })

  if (!response.ok) {
    throw new Error("Token refresh failed!")
  }

  return response.json()
}

const logout = async (token) => {
  const response = await fetch(`${BASE_URL}/auth/logout`, {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(token),
  })

  if (!response.ok) {
    throw new Error("Logout failed!")
  }

  return response.json()
}

export { login, signup, refreshToken, logout }
