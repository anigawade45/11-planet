/**
 * Centralized role and access permission structures for admin dashboard members
 */
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MODERATOR: 'moderator'
};

export const PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: ['*'], // Full access
  [ROLES.ADMIN]: [
    'courses:read', 'courses:write',
    'internships:read', 'internships:write',
    'projects:read', 'projects:write',
    'research:read', 'research:write',
    'service_inquiries:read',
    'custom_projects:read',
    'users:read', 'users:write'
  ],
  [ROLES.MODERATOR]: [
    'courses:read',
    'internships:read',
    'projects:read',
    'research:read',
    'service_inquiries:read',
    'custom_projects:read',
    'users:read'
  ]
};

/**
 * Checks if a role has permission for a specific scope
 * @param {string} role - The user role
 * @param {string} permission - The required permission scope
 * @returns {boolean} Whether permission is allowed
 */
export const hasPermission = (role, permission) => {
  const allowed = PERMISSIONS[role] || [];
  if (allowed.includes('*')) return true;
  return allowed.includes(permission);
};

export default { ROLES, PERMISSIONS, hasPermission };
