/**
 * Development fallback mock dataset for Custom Project outline submissions
 */
export const MOCK_CUSTOM_PROJECTS = [
  {
    _id: 'mock-custom-1',
    student1Name: 'Alice Green',
    student1Contact: '9876543210',
    student1Email: 'alice.green@example.com',
    student2Name: 'Bob Vance',
    student2Contact: '8765432109',
    student2Email: 'bob.vance@example.com',
    domain: 'Internet of Things',
    techStack: 'Raspberry Pi, Python, AWS IoT',
    projectIdea: 'Build a smart home monitoring system with automatic fire hazard telemetry detection.',
    documentPath: '',
    documentName: 'Alice_IoT_Outline.pdf',
    contactStatus: 'not contacted',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'mock-custom-2',
    student1Name: 'Charlie Brown',
    student1Contact: '7896541230',
    student1Email: 'charlie.brown@example.com',
    student2Name: '',
    student2Contact: '',
    student2Email: '',
    domain: 'Artificial Intelligence',
    techStack: 'TensorFlow, React, FastAPI',
    projectIdea: 'Real-time ASL sign language alphabet parser translator using computer vision.',
    documentPath: '',
    documentName: '',
    contactStatus: 'contacted',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];
