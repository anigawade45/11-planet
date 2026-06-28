import React from 'react';
import Employees from '../pages/Employees';

/**
 * Route configurations for the Employee Management module
 */
export const employeeRoutes = [
  {
    path: '/employees',
    element: <Employees />
  }
];

export default employeeRoutes;
