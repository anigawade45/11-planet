/**
 * Mock data representing service inquiries submitted by clients/students
 */
export const MOCK_SERVICE_INQUIRIES = [
  {
    _id: 'mock-service-001',
    clientName: 'Rahul Sharma',
    clientEmail: 'rahul.sharma@startup.com',
    clientContact: '9898989898',
    companyName: 'Apex Innovations',
    serviceId: 'web-development',
    serviceTitle: 'Web Development',
    projectBrief: 'We need a high-performance, modern marketing website with dynamic animations (Framer Motion) and custom CMS integration.',
    budgetRange: '₹50,000 - ₹1,00,000',
    timeline: '1 Month',
    documentName: 'apex_website_brief.pdf',
    documentPath: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    contactStatus: 'not contacted',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'mock-service-002',
    clientName: 'Priya Patel',
    clientEmail: 'priya.patel@agency.com',
    clientContact: '9797979797',
    companyName: 'Priya Designs',
    serviceId: 'ui-ux-design',
    serviceTitle: 'UI/UX Design',
    projectBrief: 'Complete redesign of our e-commerce dashboard platform to improve user flow and convert mockups to Figma design systems.',
    budgetRange: '₹30,000 - ₹50,000',
    timeline: '3 Weeks',
    documentName: '',
    documentPath: '',
    contactStatus: 'contacted',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    _id: 'mock-service-003',
    clientName: 'Vikram Singh',
    clientEmail: 'vikram.singh@corporate.com',
    clientContact: '9696969696',
    companyName: 'NextGen Solutions',
    serviceId: 'mobile-app',
    serviceTitle: 'Mobile App Development',
    projectBrief: 'Looking for a React Native cross-platform app to connect hardware telemetry sensors via Bluetooth Low Energy (BLE).',
    budgetRange: '₹1,50,000+',
    timeline: '3 Months',
    documentName: 'sensor_app_requirements.zip',
    documentPath: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    contactStatus: 'discarded',
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
];
