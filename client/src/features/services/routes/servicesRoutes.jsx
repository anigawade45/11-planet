import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const ServiceInquiry = lazy(() => import('@/features/services/pages/ServiceInquiry'));
const Services = lazy(() => import('@/features/services/pages/Services'));
const SoftwareServices = lazy(() => import('@/features/services/pages/software/SoftwareServices'));
const HardwareServices = lazy(() => import('@/features/services/pages/hardware/HardwareServices'));
const BusinessServices = lazy(() => import('@/features/services/pages/business/BusinessServices'));

// Software Detail pages
const WebDevelopment = lazy(() => import('@/features/services/pages/software/WebDevelopment'));
const AppDevelopment = lazy(() => import('@/features/services/pages/software/AppDevelopment'));
const UIUXDesign = lazy(() => import('@/features/services/pages/software/UIUXDesign'));
const DeepLearning = lazy(() => import('@/features/services/pages/software/DeepLearning'));
const AIApplication = lazy(() => import('@/features/services/pages/software/AIApplication'));
const ARVR = lazy(() => import('@/features/services/pages/software/ARVR'));
const MLModels = lazy(() => import('@/features/services/pages/software/MLModels'));

// Hardware Detail pages
const ArduinoProjects = lazy(() => import('@/features/services/pages/hardware/ArduinoProjects'));
const RoboticsProjects = lazy(() => import('@/features/services/pages/hardware/RoboticsProjects'));
const IoTProjects = lazy(() => import('@/features/services/pages/hardware/IoTProjects'));
const RaspberryPiProjects = lazy(() => import('@/features/services/pages/hardware/RaspberryPiProjects'));
const PCBDesign = lazy(() => import('@/features/services/pages/hardware/PCBDesign'));
const AutomationProjects = lazy(() => import('@/features/services/pages/hardware/AutomationProjects'));
const ThreeDPrinting = lazy(() => import('@/features/services/pages/hardware/ThreeDPrinting'));

// Business Detail pages
const DigitalMarketing = lazy(() => import('@/features/services/pages/business/DigitalMarketing'));
const SEOOptimization = lazy(() => import('@/features/services/pages/business/SEOOptimization'));
const ContentWriting = lazy(() => import('@/features/services/pages/business/ContentWriting'));
const Branding = lazy(() => import('@/features/services/pages/business/Branding'));
const BusinessAnalysis = lazy(() => import('@/features/services/pages/business/BusinessAnalysis'));
const Consulting = lazy(() => import('@/features/services/pages/business/Consulting'));
const Reelographic = lazy(() => import('@/features/services/pages/business/Reelographic'));

export const servicesRoutes = [
  { path: ROUTES.SERVICE_INQUIRY, element: <ServiceInquiry />, protected: false },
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
  { path: ROUTES.BUSINESS_REELOGRAPHIC, element: <Reelographic />, protected: false }
];
