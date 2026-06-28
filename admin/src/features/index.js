import { authRoutes } from './auth';
import { dashboardRoutes } from './dashboard';
import { coursesRoutes } from './courses';
import { internshipsRoutes } from './internships';
import { projectsRoutes } from './projects';
import { customProjectsRoutes } from './custom-projects';
import { researchRoutes } from './research';
import { serviceInquiriesRoutes } from './service-inquiries';
import { usersRoutes } from './users';
import { apiSandboxRoutes } from './api-sandbox';
import { employeeRoutes } from './employee-management';

/**
 * Aggregated routing definition from all modular feature domains
 */
export const featureRoutes = {
  auth: authRoutes,
  protected: [
    ...dashboardRoutes,
    ...coursesRoutes,
    ...internshipsRoutes,
    ...projectsRoutes,
    ...customProjectsRoutes,
    ...researchRoutes,
    ...serviceInquiriesRoutes,
    ...usersRoutes,
    ...apiSandboxRoutes,
    ...employeeRoutes,
  ]
};

export default featureRoutes;
