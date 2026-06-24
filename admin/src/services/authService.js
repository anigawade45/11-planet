/**
 * Auth Service to centralize session token management and browser storage operations
 */
export const authService = {
  getToken() {
    return localStorage.getItem('adminToken');
  },

  getUser() {
    const user = localStorage.getItem('adminUser');
    return user ? JSON.parse(user) : null;
  },

  setSession(token, user) {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminUser', JSON.stringify(user));
  },

  clearSession() {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  },

  isAuthenticated() {
    const token = this.getToken();
    return !!(token && token !== 'undefined' && token !== 'null');
  }
};

export default authService;
