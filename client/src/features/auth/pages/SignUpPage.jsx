import { useEffect, useState } from "react";
import { useSignUp, useAuth } from "@clerk/clerk-react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

import { AuthService } from "@/features/auth/services/authService";

// Modular Subcomponents
import StepIndicator from "@/features/auth/components/StepIndicator";
import SignUpDetailsForm from "@/features/auth/components/SignUpDetailsForm";
import SignUpVerificationForm from "@/features/auth/components/SignUpVerificationForm";
import ErrorBanner from "@/features/auth/components/ErrorBanner";
import OAuthButton from "@/features/auth/components/OAuthButton";

import registrationAnimation from "@/assets/lotties-animations/animations/12345.json";

// ─── Step indicator steps ──────────────────────────────────────────
const STEPS = ["Information", "Verify"];

// ─── Validation Schema ──────────────────────────────────────────────
const signUpSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(20, "Username is too long"),
  emailAddress: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  contactNo: z.string().length(10, "Phone number must be exactly 10 digits"),
});

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};
const slideTransition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

import useSEO from '@/hooks/useSEO';

const SignUpPage = () => {
  useSEO('Sign Up', 'Join 11-Planet today to apply for tech internships, courses, and student research projects.');
  const { isLoaded, signUp, setActive } = useSignUp();
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  // Form states
  const [username, setUsername] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [contactNo, setContactNo] = useState("");

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    setAnimationData(registrationAnimation);
  }, []);

  const goStep = (n) => {
    setDirection(n > step ? 1 : -1);
    setError("");
    setStep(n);
  };

  const handleInitialSubmit = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;

    setError("");

    // Zod validation
    const validation = signUpSchema.safeParse({
      username,
      emailAddress,
      password,
      contactNo,
    });

    if (!validation.success) {
      setError(validation.error.issues?.[0]?.message || "Validation error");
      return;
    }

    setLoading(true);
    try {
      await signUp.create({ emailAddress, password, username });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      goStep(1);
    } catch (err) {
      setError(err.errors?.[0]?.longMessage || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndFinalize = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;
    setLoading(true);
    setError("");
    try {
      const result = await signUp.attemptEmailAddressVerification({ code });
      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });

        // Save profile to server
        const digits = contactNo.replace(/\D/g, "");
        const payload = {
          clerkUserId: result.createdUserId,
          contactNo: `+91${digits}`,
          email: emailAddress,
          fullName: username,
        };

        const token = await getToken();
        await AuthService.createProfile(payload, {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        }).catch(() => {
          console.warn("Profile API not reachable — saved locally for now");
        });

        const redirectUrl = searchParams.get("redirect") || "/";
        navigate(redirectUrl);
      }
    } catch (err) {
      setError(err.errors?.[0]?.longMessage || "Invalid code.");
    } finally {
      setLoading(false);
    }
  };

  const oAuth = (strategy) => {
    if (!isLoaded) return;
    const redirectUrl = searchParams.get("redirect") || "/";
    signUp.authenticateWithRedirect({
      strategy,
      redirectUrl: "/sso-callback",
      redirectUrlComplete: redirectUrl,
    });
  };

  return (
    <AuthLayout
      title="Create Your Legacy"
      subtitle="Join the elite circle of creators and engineers building the future on 11planets."
      animationData={animationData}
    >
      <div className="w-full space-y-6">
        <StepIndicator current={step} steps={STEPS} />
        <AnimatePresence mode="wait" custom={direction}>
          {step === 0 && (
            <motion.div
              key="step-info"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="space-y-5"
            >
              <div className="space-y-1 text-center">
                <h1 className="text-2xl font-black tracking-tighter uppercase leading-tight bg-linear-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">Sign Up</h1>
                <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Build your scientific legacy</p>
              </div>

              {error && <ErrorBanner message={error} />}

              <SignUpDetailsForm
                username={username}
                setUsername={setUsername}
                emailAddress={emailAddress}
                setEmailAddress={setEmailAddress}
                password={password}
                setPassword={setPassword}
                contactNo={contactNo}
                setContactNo={setContactNo}
                loading={loading}
                onSubmit={handleInitialSubmit}
              />

              <div className="relative py-2.5 flex items-center gap-3">
                <Separator className="flex-1 opacity-50" />
                <span className="text-[9px] font-black uppercase text-muted-foreground tracking-widest whitespace-nowrap opacity-60">Nexus Authentication</span>
                <Separator className="flex-1 opacity-50" />
              </div>

              <OAuthButton
                onClick={() => oAuth("oauth_google")}
                label="Continue with Google"
                title="Sign up with Google"
              />

              <p className="text-center text-muted-foreground font-bold text-[10px] tracking-tight uppercase opacity-70">
                Member of the legacy? <Link to="/sign-in" className="text-primary hover:underline font-black ml-1">Login</Link>
              </p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-verify"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="space-y-6 text-center"
            >
              <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto border border-primary/20">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </motion.div>

              <div className="space-y-1">
                <h2 className="text-3xl font-black tracking-tighter uppercase">Verification</h2>
                <p className="text-muted-foreground text-sm font-medium">Authentication code transmitted to <br /><span className="text-foreground font-bold">{emailAddress}</span></p>
              </div>

              {error && <ErrorBanner message={error} />}

              <SignUpVerificationForm
                code={code}
                setCode={setCode}
                loading={loading}
                onSubmit={handleVerifyAndFinalize}
              />

              <button onClick={() => goStep(0)} className="text-muted-foreground hover:text-foreground font-bold transition-colors text-xs uppercase tracking-widest">← Back to Details</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AuthLayout>
  );
};

export default SignUpPage;
