/**
 * Auth Service to centralize session token management and browser storage operations
 */
export const authService = {
  getToken() {
    return sessionStorage.getItem('adminToken');
  },

  getUser() {
    const user = sessionStorage.getItem('adminUser');
    return user ? JSON.parse(user) : null;
  },

  setSession(token, user) {
    sessionStorage.setItem('adminToken', token);
    sessionStorage.setItem('adminUser', JSON.stringify(user));
  },

  clearSession() {
    sessionStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminUser');
  },

  async logout() {
    try {
      const { default: api } = await import('@/lib/adminApi');
      await api.post('/admin/logout');
    } catch (err) {
      console.warn('Backend logout failed or session already expired, proceeding to clear session storage.');
    } finally {
      this.clearSession();
    }
  },

  isAuthenticated() {
    const token = this.getToken();
    return !!(token && token !== 'undefined' && token !== 'null');
  }
};

export default authService;
