import { api } from './axios'
// need to implement batter error loging 
export const login = async (credentials) => {
 try{
 const response = await api.post("/api/auth/login", credentials, { skipRefresh: true });
  return response.data;
 }catch (error) {  
    throw new Error(error.response?.data?.message || error.message || 'Login failed');
 }
}

export const register = async (details) => {
  try{
    const response = await api.post("/api/auth/register", details, { skipRefresh: true });
    //console.log("register response", response.data)
    return response.data;
  }catch (error) {
    throw new Error(error.response?.data?.message || error.message || 'Registration failed');
  }
}

export const logout = async () => {
  try{
    const response = await api.post("/api/auth/logout", {}, { skipRefresh: true });
    return response.data;
  }catch (error) {
    throw new Error(error.response?.data?.message || error.message || 'Logout failed');
  }
}

// implement refresh function
export const refresh = async () => {
  try{
    const response = await api.post("/api/auth/refresh-token",);
    return response.data;
  }catch (error) {
   throw new Error(error.response?.data?.message || error.message || 'Refresh token failed');
  }
}
