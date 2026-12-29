import { api } from './axios'

export const login = async (credentials) => {
  try {
    const response = await api.post("/auth/login", credentials, { skipRefresh: true });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message || 'Login failed');
  }
}

export const register = async (details) => {
  try {
    const response = await api.post("/auth/register", details, { skipRefresh: true });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message || 'Registration failed');
  }
}

export const logout = async () => {
  try {
    const response = await api.post("/auth/logout", {}, { skipRefresh: true });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message || 'Logout failed');
  }
}

export const refresh = async () => {
  try {
    const response = await api.post("/auth/refresh-token");
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || error.message || 'Refresh token failed');
  }
}