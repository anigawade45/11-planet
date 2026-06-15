import fullStackPoster from '../assets/course/full_stack_dev_1774242907777.png';
import dataSciencePoster from '../assets/course/data_science_1774242954174.png';
import uiUxPoster from '../assets/course/ui_ux_design_1774242972356.png';
import cloudComputingPoster from '../assets/course/cloud_computing_1774243015482.png';
import mobileDevPoster from '../assets/course/mobile_dev_1774243039380.png';
import cybersecurityPoster from '../assets/course/cybersecurity_1774243235245.png';

export const courses = [
    {
        id: 'c1',
        title: 'Full Stack Web Dev',
        tagline: 'React to Node',
        domain: 'Software',
        level: 'Intermediate',
        duration: '3 Months',
        price: 0,
        poster: fullStackPoster,
        description: 'Master full-stack web development by building real-world applications using React, Node.js, Express, and MongoDB.',
        whatYouLearn: ['Build REST APIs', 'Deploy on Vercel', 'State Management with Redux', 'Authentication & Authorization'],
        syllabus: [
            { week: 1, title: 'HTML & CSS Fundamentals', topics: ['Box model', 'Flexbox'] },
            { week: 2, title: 'JavaScript Essentials', topics: ['ES6+', 'Async/Await'] },
            { week: 3, title: 'React Basics', topics: ['Components', 'Hooks', 'Props & State'] },
            { week: 4, title: 'Node & Express API', topics: ['Routing', 'Middleware', 'Controllers'] }
        ],
        instructor: {
            name: 'Dr. Sharma',
            title: 'Senior Engineer',
            bio: '10+ years of experience in building scalable web applications.',
            photo: '/team-1.jpg'
        },
        rating: 4.7,
        studentsEnrolled: 128
    },
    {
        id: 'c2',
        title: 'Data Science with Python',
        tagline: 'Analyze Data Like a Pro',
        domain: 'Data Science',
        level: 'Beginner',
        duration: '4 Months',
        price: 0,
        poster: dataSciencePoster,
        description: 'Understand the entire data science pipeline, from basic statistics and Python programming to advanced machine learning models.',
        whatYouLearn: ['Data manipulation in Pandas', 'Exploratory Data Analysis', 'Machine Learning with Scikit-Learn', 'Data Visualization'],
        syllabus: [
            { week: 1, title: 'Python Basics', topics: ['Data Types', 'Loops', 'Functions'] },
            { week: 2, title: 'Data Structures', topics: ['Lists', 'Dictionaries', 'Sets'] },
            { week: 3, title: 'Pandas & NumPy', topics: ['DataFrames', 'Series', 'Filtering Data'] },
            { week: 4, title: 'Machine Learning Basics', topics: ['Linear Regression', 'Classification', 'Model Evaluation'] }
        ],
        instructor: {
            name: 'Prof. Anjali',
            title: 'Data Scientist',
            bio: 'Data enthusiast helping students uncover patterns in complex datasets.',
            photo: '/team-2.jpg'
        },
        rating: 4.8,
        studentsEnrolled: 300
    },
    {
        id: 'c3',
        title: 'UI/UX Design Fundamentals',
        tagline: 'Design Digital Experiences',
        domain: 'Design',
        level: 'Beginner',
        duration: '2 Months',
        price: 0,
        poster: uiUxPoster,
        description: 'Learn the principles of user interface and user experience design, wireframing, prototyping, and user testing using Figma.',
        whatYouLearn: ['Figma Mastery', 'Wireframing', 'Prototyping', 'User Research'],
        syllabus: [
            { week: 1, title: 'Introduction to Design', topics: ['Color Theory', 'Typography', 'Spacing'] },
            { week: 2, title: 'UX Principles', topics: ['User Personas', 'Journey Mapping', 'Information Architecture'] },
            { week: 3, title: 'Figma Basics', topics: ['Components', 'Auto Layout', 'Interaction'] },
            { week: 4, title: 'Advanced Prototyping', topics: ['Micro-interactions', 'User Testing', 'Handoff'] }
        ],
        instructor: {
            name: 'Kabir Singh',
            title: 'Lead Product Designer',
            bio: 'Designing user-centric applications for global clients for over 8 years.',
            photo: '/team-3.jpg'
        },
        rating: 4.9,
        studentsEnrolled: 154
    },
    {
        id: 'c4',
        title: 'Cloud Computing with AWS',
        tagline: 'Scale Your Applications',
        domain: 'Cloud',
        level: 'Advanced',
        duration: '3 Months',
        price: 50,
        poster: cloudComputingPoster,
        description: 'Dive deep into Amazon Web Services architecture to design scalable, reliable, and secure enterprise applications.',
        whatYouLearn: ['EC2 & S3', 'AWS Lambda', 'VPC & Networking', 'IAM Roles'],
        syllabus: [
            { week: 1, title: 'Getting Started with AWS', topics: ['Cloud Concepts', 'AWS Global Infrastructure', 'Billing'] },
            { week: 2, title: 'Compute Services', topics: ['EC2 Instances', 'Load Balancing', 'Auto Scaling'] },
            { week: 3, title: 'Storage & Database', topics: ['S3 Buckets', 'RDS', 'DynamoDB'] },
            { week: 4, title: 'Security & Architecture', topics: ['IAM', 'VPC Creation', 'Serverless'] }
        ],
        instructor: {
            name: 'Priya Patel',
            title: 'Cloud Architect',
            bio: 'AWS Certified Solutions Architect helping organizations migrate to the cloud.',
            photo: '/team-4.jpg'
        },
        rating: 4.6,
        studentsEnrolled: 89
    },
    {
        id: 'c5',
        title: 'Mobile App Dev with Flutter',
        tagline: 'Cross-platform native apps',
        domain: 'Mobile Dev',
        level: 'Intermediate',
        duration: '2 Months',
        price: 100,
        poster: mobileDevPoster,
        description: 'Create fast, beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.',
        whatYouLearn: ['Dart Programming', 'Flutter Widgets', 'State Management', 'Firebase Integration'],
        syllabus: [
            { week: 1, title: 'Dart Fundamentals', topics: ['Variables', 'Functions', 'OOP in Dart'] },
            { week: 2, title: 'Flutter Basics', topics: ['Stateless/Stateful Widgets', 'Layouts', 'Navigation'] },
            { week: 3, title: 'State Management', topics: ['Provider', 'Bloc', 'Riverpod Basics'] },
            { week: 4, title: 'Backend & Publishing', topics: ['Firebase Auth', 'Firestore', 'App Store Setup'] }
        ],
        instructor: {
            name: 'Rahul Verma',
            title: 'Mobile App Developer',
            bio: 'Published over 10 cross-platform apps used by millions of users.',
            photo: '/team-1.jpg'
        },
        rating: 4.8,
        studentsEnrolled: 215
    },
    {
        id: 'c6',
        title: 'Introduction to Cybersecurity',
        tagline: 'Defend Cyber Threats',
        domain: 'Security',
        level: 'Beginner',
        duration: '1 Month',
        price: 200,
        poster: cybersecurityPoster,
        description: 'Learn to protect networks, computers, and data from attacks, damage, or unauthorized access.',
        whatYouLearn: ['Network Security', 'Cryptography', 'Ethical Hacking Basics', 'Threat Analysis'],
        syllabus: [
            { week: 1, title: 'Cybersecurity Concepts', topics: ['CIA Triad', 'Types of Malware', 'Social Engineering'] },
            { week: 2, title: 'Network Fundamentals', topics: ['OSI Model', 'TCP/IP', 'Firewalls'] },
            { week: 3, title: 'Cryptography', topics: ['Symmetric/Asymmetric Encryption', 'Hashing', 'Digital Signatures'] },
            { week: 4, title: 'Security Testing', topics: ['Vulnerability Assessment', 'Penetration Testing Intro', 'Incident Response'] }
        ],
        instructor: {
            name: 'Sarah Khan',
            title: 'Security Analyst',
            bio: 'Specialist in penetration testing and enterprise risk management.',
            photo: '/team-2.jpg'
        },
        rating: 4.5,
        studentsEnrolled: 402
    }
];
