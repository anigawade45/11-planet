import { useEffect } from "react";
import Lenis from "lenis";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import { AuthenticateWithRedirectCallback } from "@clerk/clerk-react";
import { Toaster } from "sonner";
import Home from "./pages/home/Home";
import NotFound from "./pages/general/NotFound";
import SignInPage from "./pages/auth/SignInPage";
import SignUpPage from "./pages/auth/SignUpPage";
import Navbar from "./components/layout/Navbar";
import CustomCursor from "./components/layout/CustomCursor";
import Footer from "./components/layout/Footer";
import PageLoader from "./components/layout/PageLoader";
import About from "./pages/about/About";
import Profile from "./pages/general/Profile";
import Team from "./pages/about/Team";
import Research from "./pages/for-students/research/Research";
import CustomProjects from "./pages/for-students/custom-projects/CustomProjects";
import ServiceInquiry from "./pages/services/ServiceInquiry";
import CourseDetail from "./pages/courses/CourseDetail";
import Internships from "./pages/internships/Internships";
import BackButton from "./components/layout/BackButton";
import Courses from "./pages/courses/Courses";
import InternshipDetail from "./pages/internships/InternshipDetail";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import StudentProjects from "./pages/for-students/student-projects/StudentProjects";
import StudentProjectDetail from "./pages/for-students/student-projects/StudentProjectDetail";
import { useAuth } from "./context/AuthContext";
import MobileNumberModal from "./components/layout/MobileNumberModal";

// Services Pages
import Services from "./pages/services/Services";
import SoftwareServices from "./pages/services/software/SoftwareServices";
import HardwareServices from "./pages/services/hardware/HardwareServices";
import BusinessServices from "./pages/services/business/BusinessServices";

// Software Services Detail Pages
import WebDevelopment from "./pages/services/software/WebDevelopment";
import AppDevelopment from "./pages/services/software/AppDevelopment";
import UIUXDesign from "./pages/services/software/UIUXDesign";
import DeepLearning from "./pages/services/software/DeepLearning";
import AIApplication from "./pages/services/software/AIApplication";
import ARVR from "./pages/services/software/ARVR";
import MLModels from "./pages/services/software/MLModels";

// Hardware Services Detail Pages
import ArduinoProjects from "./pages/services/hardware/ArduinoProjects";
import RoboticsProjects from "./pages/services/hardware/RoboticsProjects";
import IoTProjects from "./pages/services/hardware/IoTProjects";
import RaspberryPiProjects from "./pages/services/hardware/RaspberryPiProjects";
import PCBDesign from "./pages/services/hardware/PCBDesign";
import AutomationProjects from "./pages/services/hardware/AutomationProjects";
import ThreeDPrinting from "./pages/services/hardware/ThreeDPrinting";

// Business Services Detail Pages
import DigitalMarketing from "./pages/services/business/DigitalMarketing";
import SEOOptimization from "./pages/services/business/SEOOptimization";
import ContentWriting from "./pages/services/business/ContentWriting";
import Branding from "./pages/services/business/Branding";
import BusinessAnalysis from "./pages/services/business/BusinessAnalysis";
import Consulting from "./pages/services/business/Consulting";
import Reelographic from "./pages/services/business/Reelographic";

const App = () => {
  const { isSignedIn, needsMobileNumber } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <CustomCursor />
      <Navbar />
      {isSignedIn && needsMobileNumber && <MobileNumberModal />}

      <PageLoader />
      <Toaster position="top-center" expand={true} richColors />
      <main className="">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route
            path="/sso-callback"
            element={<AuthenticateWithRedirectCallback />}
          />
          <Route path="/profile/*" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/internships/:id" element={<InternshipDetail />} />
          <Route path="/student-projects" element={<StudentProjects />} />
          <Route path="/student-projects/:id" element={<StudentProjectDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/research" element={<Research />} />
          <Route path="/custom-projects" element={<CustomProjects />} />
          <Route path="/service-inquiry" element={<ServiceInquiry />} />

          {/* Services Routes */}
          <Route path="/services" element={<Services />} />
          <Route path="/services/software" element={<SoftwareServices />} />
          <Route path="/services/hardware" element={<HardwareServices />} />
          <Route path="/services/business" element={<BusinessServices />} />

          {/* Software Detail Routes */}
          <Route path="/services/software/web-development" element={<WebDevelopment />} />
          <Route path="/services/software/app-development" element={<AppDevelopment />} />
          <Route path="/services/software/ui-ux-design" element={<UIUXDesign />} />
          <Route path="/services/software/deep-learning" element={<DeepLearning />} />
          <Route path="/services/software/ai-application" element={<AIApplication />} />
          <Route path="/services/software/ar-vr" element={<ARVR />} />
          <Route path="/services/software/ml-models" element={<MLModels />} />

          {/* Hardware Detail Routes */}
          <Route path="/services/hardware/arduino-projects" element={<ArduinoProjects />} />
          <Route path="/services/hardware/robotics-projects" element={<RoboticsProjects />} />
          <Route path="/services/hardware/iot-projects" element={<IoTProjects />} />
          <Route path="/services/hardware/raspberry-pi-projects" element={<RaspberryPiProjects />} />
          <Route path="/services/hardware/pcb-design" element={<PCBDesign />} />
          <Route path="/services/hardware/automation-projects" element={<AutomationProjects />} />
          <Route path="/services/hardware/3d-printing" element={<ThreeDPrinting />} />

          {/* Business Detail Routes */}
          <Route path="/services/business/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/services/business/seo-optimization" element={<SEOOptimization />} />
          <Route path="/services/business/content-writing" element={<ContentWriting />} />
          <Route path="/services/business/branding" element={<Branding />} />
          <Route path="/services/business/business-analysis" element={<BusinessAnalysis />} />
          <Route path="/services/business/consulting" element={<Consulting />} />
          <Route path="/services/business/reelographic" element={<Reelographic />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;