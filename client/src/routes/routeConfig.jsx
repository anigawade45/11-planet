import React, { lazy } from 'react';
import { ROUTES } from '../constants/routes';

// Lazy load all page components
const Home = lazy(() => import('../pages/home/Home'));
const SignInPage = lazy(() => import('../pages/auth/SignInPage'));
const SignUpPage = lazy(() => import('../pages/auth/SignUpPage'));
const Profile = lazy(() => import('../pages/general/Profile'));
const About = lazy(() => import('../pages/about/About'));
const Courses = lazy(() => import('../pages/courses/Courses'));
const CourseDetail = lazy(() => import('../pages/courses/CourseDetail'));
const Internships = lazy(() => import('../pages/internships/Internships'));
const InternshipDetail = lazy(() => import('../pages/internships/InternshipDetail'));
const StudentProjects = lazy(() => import('../pages/for-students/student-projects/StudentProjects'));
const StudentProjectDetail = lazy(() => import('../pages/for-students/student-projects/StudentProjectDetail'));
const Team = lazy(() => import('../pages/about/Team'));
const Research = lazy(() => import('../pages/for-students/research/Research'));
const CustomProjects = lazy(() => import('../pages/for-students/custom-projects/CustomProjects'));
const ServiceInquiry = lazy(() => import('../pages/services/ServiceInquiry'));
const Services = lazy(() => import('../pages/services/Services'));
const SoftwareServices = lazy(() => import('../pages/services/software/SoftwareServices'));
const HardwareServices = lazy(() => import('../pages/services/hardware/HardwareServices'));
const BusinessServices = lazy(() => import('../pages/services/business/BusinessServices'));

// Software Detail pages
const WebDevelopment = lazy(() => import('../pages/services/software/WebDevelopment'));
const AppDevelopment = lazy(() => import('../pages/services/software/AppDevelopment'));
const UIUXDesign = lazy(() => import('../pages/services/software/UIUXDesign'));
const DeepLearning = lazy(() => import('../pages/services/software/DeepLearning'));
const AIApplication = lazy(() => import('../pages/services/software/AIApplication'));
const ARVR = lazy(() => import('../pages/services/software/ARVR'));
const MLModels = lazy(() => import('../pages/services/software/MLModels'));

// Hardware Detail pages
const ArduinoProjects = lazy(() => import('../pages/services/hardware/ArduinoProjects'));
const RoboticsProjects = lazy(() => import('../pages/services/hardware/RoboticsProjects'));
const IoTProjects = lazy(() => import('../pages/services/hardware/IoTProjects'));
const RaspberryPiProjects = lazy(() => import('../pages/services/hardware/RaspberryPiProjects'));
const PCBDesign = lazy(() => import('../pages/services/hardware/PCBDesign'));
const AutomationProjects = lazy(() => import('../pages/services/hardware/AutomationProjects'));
const ThreeDPrinting = lazy(() => import('../pages/services/hardware/ThreeDPrinting'));

// Business Detail pages
const DigitalMarketing = lazy(() => import('../pages/services/business/DigitalMarketing'));
const SEOOptimization = lazy(() => import('../pages/services/business/SEOOptimization'));
const ContentWriting = lazy(() => import('../pages/services/business/ContentWriting'));
const Branding = lazy(() => import('../pages/services/business/Branding'));
const BusinessAnalysis = lazy(() => import('../pages/services/business/BusinessAnalysis'));
const Consulting = lazy(() => import('../pages/services/business/Consulting'));
const Reelographic = lazy(() => import('../pages/services/business/Reelographic'));

export const routeConfig = [
  { path: ROUTES.HOME, element: <Home />, protected: false },
  { path: ROUTES.SIGN_IN, element: <SignInPage />, protected: false },
  { path: ROUTES.SIGN_UP, element: <SignUpPage />, protected: false },
  { path: ROUTES.PROFILE, element: <Profile />, protected: true },
  { path: ROUTES.ABOUT, element: <About />, protected: false },
  { path: ROUTES.COURSES, element: <Courses />, protected: false },
  { path: ROUTES.COURSE_DETAIL, element: <CourseDetail />, protected: false },
  { path: ROUTES.INTERNSHIPS, element: <Internships />, protected: false },
  { path: ROUTES.INTERNSHIP_DETAIL, element: <InternshipDetail />, protected: false },
  { path: ROUTES.STUDENT_PROJECTS, element: <StudentProjects />, protected: false },
  { path: ROUTES.STUDENT_PROJECT_DETAIL, element: <StudentProjectDetail />, protected: false },
  { path: ROUTES.TEAM, element: <Team />, protected: false },
  { path: ROUTES.RESEARCH, element: <Research />, protected: false },
  { path: ROUTES.CUSTOM_PROJECTS, element: <CustomProjects />, protected: false },
  { path: ROUTES.SERVICE_INQUIRY, element: <ServiceInquiry />, protected: false },

  // Services
  { path: ROUTES.SERVICES, element: <Services />, protected: false },
  { path: ROUTES.SERVICES_SOFTWARE, element: <SoftwareServices />, protected: false },
  { path: ROUTES.SERVICES_HARDWARE, element: <HardwareServices />, protected: false },
  { path: ROUTES.SERVICES_BUSINESS, element: <BusinessServices />, protected: false },

  // Software Detail
  { path: ROUTES.SOFTWARE_WEB_DEV, element: <WebDevelopment />, protected: false },
  { path: ROUTES.SOFTWARE_APP_DEV, element: <AppDevelopment />, protected: false },
  { path: ROUTES.SOFTWARE_UI_UX, element: <UIUXDesign />, protected: false },
  { path: ROUTES.SOFTWARE_DEEP_LEARNING, element: <DeepLearning />, protected: false },
  { path: ROUTES.SOFTWARE_AI_APP, element: <AIApplication />, protected: false },
  { path: ROUTES.SOFTWARE_AR_VR, element: <ARVR />, protected: false },
  { path: ROUTES.SOFTWARE_ML_MODELS, element: <MLModels />, protected: false },

  // Hardware Detail
  { path: ROUTES.HARDWARE_ARDUINO, element: <ArduinoProjects />, protected: false },
  { path: ROUTES.HARDWARE_ROBOTICS, element: <RoboticsProjects />, protected: false },
  { path: ROUTES.HARDWARE_IOT, element: <IoTProjects />, protected: false },
  { path: ROUTES.HARDWARE_RASPBERRY_PI, element: <RaspberryPiProjects />, protected: false },
  { path: ROUTES.HARDWARE_PCB, element: <PCBDesign />, protected: false },
  { path: ROUTES.HARDWARE_AUTOMATION, element: <AutomationProjects />, protected: false },
  { path: ROUTES.HARDWARE_3D_PRINTING, element: <ThreeDPrinting />, protected: false },

  // Business Detail
  { path: ROUTES.BUSINESS_DIGITAL_MARKETING, element: <DigitalMarketing />, protected: false },
  { path: ROUTES.BUSINESS_SEO, element: <SEOOptimization />, protected: false },
  { path: ROUTES.BUSINESS_CONTENT, element: <ContentWriting />, protected: false },
  { path: ROUTES.BUSINESS_BRANDING, element: <Branding />, protected: false },
  { path: ROUTES.BUSINESS_ANALYSIS, element: <BusinessAnalysis />, protected: false },
  { path: ROUTES.BUSINESS_CONSULTING, element: <Consulting />, protected: false },
  { path: ROUTES.BUSINESS_REELOGRAPHIC, element: <Reelographic />, protected: false },
];
