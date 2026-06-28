/**
 * Generates initials and a color gradient class based on the employee's name.
 * Used as a premium avatar replacement.
 * 
 * @param {string} name Employee name
 * @returns {Object} { initials: string, gradientClass: string }
 */
export const getAvatarInfo = (name = '') => {
  const cleanName = name.trim();
  if (!cleanName) {
    return { initials: 'EE', gradientClass: 'from-slate-600 to-slate-800' };
  }

  const parts = cleanName.split(/\s+/);
  let initials = '';
  if (parts.length > 1) {
    initials = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  } else {
    initials = cleanName.slice(0, 2).toUpperCase();
  }

  // Generate a deterministic index based on the name length and characters
  let hash = 0;
  for (let i = 0; i < cleanName.length; i++) {
    hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % 6;

  const GRADIENTS = [
    'from-pink-500 to-rose-500 text-white border-pink-400/25',
    'from-purple-500 to-indigo-500 text-white border-purple-400/25',
    'from-blue-500 to-cyan-500 text-white border-blue-400/25',
    'from-emerald-500 to-teal-500 text-white border-emerald-400/25',
    'from-orange-500 to-amber-500 text-white border-orange-400/25',
    'from-violet-600 to-fuchsia-600 text-white border-violet-500/25'
  ];

  return {
    initials,
    gradientClass: GRADIENTS[index]
  };
};

/**
 * Filters the list of employees based on search, status, and domain/department.
 * 
 * @param {Array} employees List of employee objects
 * @param {Object} filters Current filter state
 * @returns {Array} Filtered list
 */
export const getFilteredEmployees = (employees = [], filters = {}) => {
  let data = [...employees];
  
  if (filters.status && filters.status !== 'All') {
    data = data.filter(item => item.status === filters.status);
  }
  
  if (filters.domain && filters.domain !== 'All') {
    data = data.filter(item => item.domain === filters.domain);
  }
  
  if (filters.search) {
    const query = filters.search.toLowerCase().trim();
    data = data.filter(item =>
      (item.name && item.name.toLowerCase().includes(query)) ||
      (item.email && item.email.toLowerCase().includes(query)) ||
      (item.mobile && item.mobile.includes(query)) ||
      (item.employeeId && item.employeeId.toLowerCase().includes(query))
    );
  }
  return data;
};

/**
 * Performs frontend form validation.
 * 
 * @param {Object} data Employee fields
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validateEmployeeData = (data = {}) => {
  const errors = {};
  
  if (!data.name?.trim()) {
    errors.name = 'Employee Name is required.';
  }
  
  if (!data.mobile?.trim()) {
    errors.mobile = 'Mobile Number is required.';
  } else if (!/^\d{10}$/.test(data.mobile.trim())) {
    errors.mobile = 'Mobile Number must contain exactly 10 digits.';
  }
  
  if (!data.email?.trim()) {
    errors.email = 'Email Address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Email Address must be a valid email format.';
  }
  
  if (!data.domain || data.domain === 'All') {
    errors.domain = 'Domain / Department is required.';
  }
  
  if (!data.dob) {
    errors.dob = 'Date of Birth (DOB) is required.';
  }
  
  if (!data.dateOfJoining) {
    errors.dateOfJoining = 'Date of Joining is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
