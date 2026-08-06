import api from './axios';

const authService = {
  /**
   * @description Register a new user
   */
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  /**
   * @description Login user
   */
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  /**
   * @description Logout user
   */
  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  /**
   * @description Get current user profile
   */
  getMe: async () => {
    const response = await api.get('/profiles/me');
    return response.data;
  }
};

export default authService;
