import { useEffect } from "react";
import Lenis from "lenis";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import { AuthenticateWithRedirectCallback } from "@clerk/clerk-react";
import { Toaster } from "sonner";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import SignInPage from "./pages/auth/SignInPage";
import SignUpPage from "./pages/auth/SignUpPage";
import Navbar from "./components/layout/Navbar";
import CustomCursor from "./components/layout/CustomCursor";
import Footer from "./components/layout/Footer";
import PageLoader from "./components/layout/PageLoader";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Team from "./pages/Team";
import Research from "./pages/Research";
import CourseDetail from "./pages/CourseDetail";
import Internships from "./pages/Internships";
import BackButton from "./components/layout/BackButton";
import Courses from "./pages/Courses";
import InternshipDetail from "./pages/InternshipDetail";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import MiniProjects from "./pages/MiniProjects";
import MiniProjectDetail from "./pages/MiniProjectDetail";
import { useAuth } from "./context/AuthContext";
import MobileNumberModal from "./components/layout/MobileNumberModal";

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
          <Route path="/mini-projects" element={<MiniProjects />} />
          <Route path="/mini-projects/:id" element={<MiniProjectDetail />} />
          <Route path="/team" element={<Team />} />
          <Route
            path="/research"
            element={
              <ProtectedRoute>
                <Research />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
          <Route path="/research" element={<Research />} /> 
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;