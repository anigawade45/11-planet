/**
 * Mock data representing student research outline submissions
 */
export const MOCK_RESEARCH_SUBMISSIONS = [
  {
    _id: 'mock-research-001',
    fullName: 'Aniket Gawade',
    email: 'aniket.gawade@student.com',
    contactNo: '9988776655',
    domain: 'Machine Learning',
    researchTopic: 'Optimizing Neural Network Inference on Edge Devices',
    message: 'I am interested in researching quantization and pruning methods to execute deep learning models on low-power IoT microcontrollers.',
    documentName: 'edge_ml_proposal.pdf',
    documentPath: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    contactStatus: 'not contacted',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'mock-research-002',
    fullName: 'Prathamesh Patil',
    email: 'prathamesh.patil@student.com',
    contactNo: '9876543210',
    domain: 'Embedded Systems',
    researchTopic: 'Secure RTOS Firmware Updates over-the-air (FOTA)',
    message: 'This project proposes a secure cryptographic signature checking mechanism for firmware updates in ESP32 based RTOS applications.',
    documentName: 'fota_security_outline.pdf',
    documentPath: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    contactStatus: 'contacted',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    _id: 'mock-research-003',
    fullName: 'Sneha Shinde',
    email: 'sneha.shinde@student.com',
    contactNo: '7766554433',
    domain: 'Web Development',
    researchTopic: 'Analysis of Micro-Frontend Communication Overhead',
    message: 'Investigating performance overhead of dynamic module federation versus CustomEvents inside standard web component shells.',
    documentName: 'micro_frontends_performance.pdf',
    documentPath: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    contactStatus: 'discarded',
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
];
