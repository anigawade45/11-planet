import React from 'react';
import ServiceInquiries from '../pages/ServiceInquiries';
import ServiceInquiryDetails from '../pages/ServiceInquiryDetails';

export const serviceInquiriesRoutes = [
  {
    path: '/service-inquiries',
    element: <ServiceInquiries />
  },
  {
    path: '/service-inquiries/:id/details',
    element: <ServiceInquiryDetails />
  }
];

export default serviceInquiriesRoutes;
