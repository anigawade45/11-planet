import { homeRoutes } from './home';
import { authRoutes } from './auth';
import { aboutRoutes } from './about';
import { coursesRoutes } from './courses';
import { internshipsRoutes } from './internships';
import { projectsRoutes } from './projects';
import { researchRoutes } from './research';
import { customProjectsRoutes } from './custom-projects';
import { servicesRoutes } from './services';
import { profileRoutes } from './profile';
import { apiSandboxRoutes } from './api-sandbox';

export const featureRoutes = {
  public: [
    ...homeRoutes,
    ...authRoutes,
    ...aboutRoutes,
    ...coursesRoutes,
    ...internshipsRoutes,
    ...projectsRoutes,
    ...researchRoutes,
    ...customProjectsRoutes,
    ...servicesRoutes,
    ...(import.meta.env.DEV ? apiSandboxRoutes : []),
  ],
  protected: [
    ...profileRoutes,
  ],
};

export default featureRoutes;
export { NotFound } from './general';
