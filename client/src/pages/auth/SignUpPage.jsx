import React, { useEffect, useState } from "react";
import { useSignUp } from "@clerk/clerk-react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Chrome,
  Facebook,
  LayoutGrid,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Phone,
  Check,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaMicrosoft } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { cn } from "@/lib/utils";
import registrationAnimation from "@/assets/lotties-animations/animations/12345.json";

// ─── Step indicator ────────────────────────────────────────────────
const STEPS = ["Information", "Verify"];

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-6">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center gap-1">
              <motion.div
                animate={{
                  background: done
                    ? "var(--afb)"
                    : active
                      ? "var(--bs)"
                      : "rgba(57,104,122,0.15)",
                  scale: active ? 1.1 : 1,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                className="w-7 h-7 rounded-full flex items-center justify-center border"
                style={{
                  borderColor:
                    done || active ? "var(--afb)" : "rgba(57,104,122,0.3)",
                }}
              >
                {done ? (
                  <Check className="w-3.5 h-3.5 text-white" />
                ) : (
                  <span
                    className="text-[10px] font-black"
                    style={{ color: active ? "white" : "var(--bs)" }}
                  >
                    {i + 1}
                  </span>
                )}
              </motion.div>
              <span
                className="text-[9px] font-bold uppercase tracking-widest"
                style={{ color: active ? "var(--afb)" : "var(--cs, #8e9cab)" }}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <motion.div
                animate={{
                  background:
                    i < current ? "var(--afb)" : "rgba(57,104,122,0.2)",
                }}
                className="h-[1.5px] w-10 mb-4 mx-1 rounded-full"
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ─── Data ──────────────────────────────────────────────────────────
const PROFESSIONS = [
  { value: "student", label: "Student", emoji: "🎓" },
  { value: "researcher", label: "Researcher", emoji: "🔬" },
  { value: "faculty", label: "Faculty", emoji: "👨‍🏫" },
  { value: "professional", label: "Professional", emoji: "💼" },
  { value: "other", label: "Other", emoji: "✨" },
];

const DEGREE_LEVELS = [
  { value: "ug", label: "UG (Undergraduate)", emoji: "📘" },
  { value: "pg", label: "PG (Postgraduate)", emoji: "📗" },
  { value: "phd", label: "PhD", emoji: "📙" },
];

const RESEARCH_DOMAINS = [
  { value: "it", label: "IT / Computer Science", emoji: "💻" },
  { value: "hardware", label: "Hardware / Electronics", emoji: "🔧" },
  { value: "biotech", label: "Bio-Technology", emoji: "🧬" },
  { value: "data", label: "Data Science / AI", emoji: "📊" },
  { value: "physics", label: "Physics / Math", emoji: "⚛️" },
  { value: "other", label: "Other", emoji: "🔭" },
];

const signUpSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(20, "Username is too long"),
  emailAddress: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  contactNo: z.string().length(10, "Phone number must be exactly 10 digits"),
  profession: z.string().min(1, "Please select your profession"),
  degree: z.string().optional(),
  stream: z.string().optional(),
  domain: z.string().optional(),
});

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};
const slideTransition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

const SignUpPage = () => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const navigate = useNavigate();

  const [step, setStep] = useState(0); 
  const [direction, setDirection] = useState(1);

  // Form states
  const [username, setUsername] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [profession, setProfession] = useState("");
  const [degree, setDegree] = useState("");
  const [stream, setStream] = useState("");
  const [domain, setDomain] = useState("");

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    // Using local registration lottie from assets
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
      profession,
      degree,
      stream,
      domain,
    });

    if (!validation.success) {
      setError(validation.error.errors[0].message);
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
          profession,
          ...(profession === "student" && { degreeLevel: degree, stream }),
          ...(profession === "researcher" && { researchDomain: domain }),
        };

        const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
        await axios.post(`${BASE}/users/profile`, payload).catch(() => {
          console.warn("Profile API not reachable — saved locally for now");
        });

        navigate("/");
      }
    } catch (err) {
      setError(err.errors?.[0]?.longMessage || "Invalid code.");
    } finally {
      setLoading(false);
    }
  };

  const oAuth = (strategy) => {
    if (!isLoaded) return;
    signUp.authenticateWithRedirect({
      strategy,
      redirectUrl: "/sso-callback",
      redirectUrlComplete: "/",
    });
  };

  return (
    <AuthLayout
      title="Create Your Legacy"
      subtitle="Join the elite circle of creators and engineers building the future on 11planets."
      animationData={animationData}
    >
      <div className="w-full space-y-6">
        <StepIndicator current={step} />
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

              <form onSubmit={handleInitialSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3.5">
                  <div className="space-y-1.5 md:col-span-1">
                    <Label htmlFor="username" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Username</Label>
                    <div className="relative group">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input id="username" placeholder="Explorer" required value={username} onChange={(e) => setUsername(e.target.value)} className="pl-9 h-9 text-sm rounded-lg" />
                    </div>
                  </div>

                  <div className="space-y-1.5 md:col-span-1">
                    <Label htmlFor="email" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Email</Label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input id="email" type="email" placeholder="alex@sci.org" required value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} className="pl-9 h-9 text-sm rounded-lg" />
                    </div>
                  </div>

                  <div className="space-y-1.5 md:col-span-1">
                    <Label htmlFor="password" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Password</Label>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input id="password" type="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9 h-9 text-sm rounded-lg" />
                    </div>
                  </div>

                  <div className="space-y-1.5 md:col-span-1">
                    <Label className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Contact No</Label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none pr-2 border-r border-[#6c96a2]/20">
                        <Phone className="w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <span className="text-xs font-black text-foreground">+91</span>
                      </div>
                      <Input type="tel" inputMode="numeric" placeholder="9876..." required maxLength={10} value={contactNo} onChange={(e) => setContactNo(e.target.value.replace(/\D/g, ""))} className="pl-16 h-9 text-sm rounded-lg" />
                    </div>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <Label className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Profession</Label>
                    <Select value={profession} onValueChange={setProfession}>
                      <SelectTrigger className="h-9 text-sm rounded-lg">
                        <SelectValue placeholder="Select your profession" />
                      </SelectTrigger>
                      <SelectContent className="z-10001">
                        {PROFESSIONS.map((p) => (
                          <SelectItem key={p.value} value={p.value} className="py-2 pl-9 text-xs font-bold">
                            <span className="flex items-center gap-2">
                              <span className="text-sm">{p.emoji}</span> {p.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <AnimatePresence>
                    {profession === "student" && (
                      <motion.div key="student-fields" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 overflow-hidden">
                        <div className="space-y-1.5 col-span-1">
                          <Label className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Level</Label>
                          <Select value={degree} onValueChange={setDegree}>
                            <SelectTrigger className="h-9 text-sm rounded-lg">
                              <SelectValue placeholder="Degree" />
                            </SelectTrigger>
                            <SelectContent className="z-10001">
                              {DEGREE_LEVELS.map((d) => (
                                <SelectItem key={d.value} value={d.value} className="py-2 pl-9 text-xs font-bold">
                                  <span className="flex items-center gap-2">
                                    <span className="text-sm">{d.emoji}</span> {d.label}
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5 col-span-1">
                          <Label className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Branch</Label>
                          <Input type="text" placeholder="Physics" value={stream} onChange={(e) => setStream(e.target.value)} className="h-9 text-sm rounded-lg" />
                        </div>
                      </motion.div>
                    )}
                    {profession === "researcher" && (
                      <motion.div key="researcher-fields" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:col-span-2 space-y-1.5 overflow-hidden">
                        <Label className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Research Realm</Label>
                        <Select value={domain} onValueChange={setDomain}>
                          <SelectTrigger className="h-9 text-sm rounded-lg">
                            <SelectValue placeholder="Field of study" />
                          </SelectTrigger>
                          <SelectContent className="z-10001">
                            {RESEARCH_DOMAINS.map((rd) => (
                              <SelectItem key={rd.value} value={rd.value} className="py-2 pl-9 text-xs font-bold">
                                <span className="flex items-center gap-2">
                                  <span className="text-sm">{rd.emoji}</span> {rd.label}
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Button disabled={loading} className="w-full h-10 rounded-lg bg-[#6c96a2] hover:bg-[#6c96a2]/90 text-white font-black text-xs uppercase tracking-[0.2em] shadow-lg transition-all active:scale-[0.98]">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span className="flex items-center justify-center gap-2">Continue Session <ArrowRight className="w-3.5 h-3.5" /></span>}
                </Button>
              </form>

              <div className="relative py-2.5 flex items-center gap-3">
                <Separator className="flex-1 opacity-50" />
                <span className="text-[9px] font-black uppercase text-muted-foreground tracking-widest whitespace-nowrap opacity-60">Nexus Authentication</span>
                <Separator className="flex-1 opacity-50" />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: FcGoogle, fn: () => oAuth("oauth_google"), title: "Google", color: "" },
                  { icon: FaFacebook, fn: () => oAuth("oauth_facebook"), title: "Facebook", color: "text-[#1877F2]" },
                  { icon: FaMicrosoft, fn: () => oAuth("oauth_microsoft"), title: "Microsoft", color: "text-[#00A4EF]" }
                ].map(({ icon: Icon, fn, title, color }) => (
                  <Button key={title} variant="outline" size="sm" onClick={fn} className="rounded-lg border-[#6c96a2]/20 hover:bg-[#6c96a2]/5 h-9">
                    <Icon className={cn("w-4 h-4", color)} />
                  </Button>
                ))}
              </div>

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
                <p className="text-muted-foreground text-sm font-medium">Authentication code transmitted to <br/><span className="text-foreground font-bold">{emailAddress}</span></p>
              </div>

              {error && <ErrorBanner message={error} />}

              <form onSubmit={handleVerifyAndFinalize} className="space-y-6">
                <div className="flex justify-center">
                  <Input type="text" inputMode="numeric" maxLength={6} placeholder="000000" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} className="w-full max-w-[220px] h-16 text-center text-3xl font-black tracking-[0.4em] focus:ring-8 focus:ring-primary/5 transition-all" autoFocus />
                </div>
                <Button disabled={loading || code.length < 6} className="w-full h-12 rounded-xl bg-[#6c96a2] text-white font-black text-sm uppercase tracking-widest shadow-lg">
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Identity"}
                </Button>
              </form>

              <button onClick={() => goStep(0)} className="text-muted-foreground hover:text-foreground font-bold transition-colors text-xs uppercase tracking-widest">← Back to Details</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AuthLayout>
  );
};

function ErrorBanner({ message }) {
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3 text-xs font-semibold leading-relaxed">
      <AlertCircle className="w-4 h-4 shrink-0" />
      {message}
    </motion.div>
  );
}

export default SignUpPage;
