import { useEffect } from "react";
import Lenis from "lenis";
import "./App.css";
import { Toaster } from "sonner";
import Navbar from "./components/layout/Navbar";
import CustomCursor from "./components/layout/CustomCursor";
import Footer from "./components/layout/Footer";
import PageLoader from "./components/layout/PageLoader";
import { useAuth } from "./hooks/useAuth";
import MobileNumberModal from "./components/layout/MobileNumberModal";
import { ErrorBoundary } from "./components/shared/ErrorBoundary";
import AppRoutes from "./routes/AppRoutes";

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
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <CustomCursor />
        <Navbar />
        {isSignedIn && needsMobileNumber && <MobileNumberModal />}

        <PageLoader />
        <Toaster position="top-center" expand={true} richColors />
        <main className="">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
};

export default App;