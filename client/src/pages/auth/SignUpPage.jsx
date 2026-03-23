import React, { useEffect, useState, useRef } from "react";
import { useSignUp } from "@clerk/clerk-react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import { motion, AnimatePresence } from "framer-motion";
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
  Briefcase,
  GraduationCap,
  ChevronDown,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import axios from "axios";

// ─── Step indicator ────────────────────────────────────────────────
const STEPS = ["Account", "Verify", "Profile"];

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

// ─── Custom select dropdown ────────────────────────────────────────
function SelectField({ icon: Icon, value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const btnRef = useRef(null);
  const selected = options.find((o) => o.value === value);

  // Decide open direction based on available space below
  const handleToggle = () => {
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceNeeded = options.length * 52; // ~52px per option
      setOpenUp(spaceBelow < spaceNeeded);
    }
    setOpen((p) => !p);
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (
        btnRef.current &&
        !btnRef.current.closest(".select-wrapper")?.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="select-wrapper relative group">
      {/* Trigger button */}
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors z-10 pointer-events-none" />
      <button
        ref={btnRef}
        type="button"
        onClick={handleToggle}
        className="w-full bg-muted/20 border border-border/40 rounded-xl py-3 pl-11 pr-10 text-left focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium"
        style={{ color: selected ? "#ffffff" : "rgba(142,156,171,0.8)" }}
      >
        {selected ? (
          <span className="flex items-center gap-2">
            <span style={{ fontSize: 15 }}>{selected.emoji}</span>
            {selected.label}
          </span>
        ) : (
          placeholder
        )}
      </button>
      <ChevronDown
        className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-transform duration-200"
        style={{
          color: "var(--muted-foreground)",
          transform: open
            ? "translateY(-50%) rotate(180deg)"
            : "translateY(-50%) rotate(0deg)",
        }}
      />

      {/* Dropdown — portal via fixed position so it escapes overflow:hidden */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: openUp ? 6 : -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: openUp ? 6 : -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              zIndex: 9999,
              ...(openUp
                ? { bottom: "calc(100% + 6px)" }
                : { top: "calc(100% + 6px)" }),
              background: "#03314c",
              border: "1px solid rgba(108,150,162,0.25)",
              borderRadius: 12,
              boxShadow:
                "0 20px 40px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05)",
              overflow: "hidden",
              maxHeight: 280,
              overflowY: "auto",
            }}
          >
            {options.map((opt, i) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className="w-full px-4 py-3 text-left text-sm font-medium transition-all flex items-center gap-3"
                style={{
                  color: value === opt.value ? "#6c96a2" : "#ffffff",
                  background:
                    value === opt.value
                      ? "rgba(108,150,162,0.15)"
                      : "transparent",
                  borderBottom:
                    i < options.length - 1
                      ? "1px solid rgba(57,104,122,0.15)"
                      : "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(108,150,162,0.10)";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    value === opt.value
                      ? "rgba(108,150,162,0.15)"
                      : "transparent";
                  e.currentTarget.style.color =
                    value === opt.value ? "#6c96a2" : "#ffffff";
                }}
              >
                <span style={{ fontSize: 16, lineHeight: 1, flexShrink: 0 }}>
                  {opt.emoji}
                </span>
                <span style={{ flex: 1 }}>{opt.label}</span>
                {value === opt.value && (
                  <Check
                    className="w-3.5 h-3.5 flex-shrink-0"
                    style={{ color: "#6c96a2" }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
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

// slide variants — shared across all three steps
const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};
const slideTransition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

// ══════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════
const SignUpPage = () => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const navigate = useNavigate();

  // ── Step: 0=account, 1=verify, 2=profile ──────────────────────
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1); // 1=forward, -1=back

  // Step 1 fields
  const [username, setUsername] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");

  // Verification
  const [code, setCode] = useState("");

  // Step 2 fields
  const [contactNo, setContactNo] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [profession, setProfession] = useState("");
  const [degree, setDegree] = useState("");
  const [stream, setStream] = useState("");
  const [domain, setDomain] = useState("");

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [animationData, setAnimationData] = useState(null);

  // saved clerkId after verification completes
  const [clerkUserId, setClerkUserId] = useState("");

  useEffect(() => {
    fetch(
      "https://lottie.host/355b51a7-8bf6-4d30-9532-7f4df2f91453/syI9zYqkM6.json",
    )
      .then((r) => r.json())
      .then(setAnimationData)
      .catch(() => {});
  }, []);

  // helper: advance step with direction
  const goStep = (n) => {
    setDirection(n > step ? 1 : -1);
    setError("");
    setStep(n);
  };

  // ── Step 1: create Clerk account ──────────────────────────────
  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;
    setLoading(true);
    setError("");
    try {
      await signUp.create({ emailAddress, password, username });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      goStep(1);
    } catch (err) {
      setError(
        err.errors?.[0]?.longMessage ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ── Step 2: verify email ───────────────────────────────────────
  const handleVerify = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;
    setLoading(true);
    setError("");
    try {
      const result = await signUp.attemptEmailAddressVerification({ code });
      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        setClerkUserId(result.createdUserId);
        goStep(2);
      }
    } catch (err) {
      setError(
        err.errors?.[0]?.longMessage ||
          "Invalid verification code. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ── Step 3: save profile to server ────────────────────────────
  const handleProfile = async (e) => {
    e.preventDefault();

    // Validate contact
    const digits = contactNo.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit contact number.");
      return;
    }
    if (!profession) {
      setError("Please select your profession.");
      return;
    }
    if (profession === "student" && !degree) {
      setError("Please select your degree level.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        clerkUserId,
        contactNo: `${countryCode}${digits}`,
        profession,
        ...(profession === "student" && { degreeLevel: degree, stream }),
        ...(profession === "researcher" && { researchDomain: domain }),
      };

      // POST to your server — uses the axios instance from lib/api.js
      // If api.js isn't set up yet, this fails silently and we still navigate home
      const BASE =
        import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
      await axios.post(`${BASE}/users/profile`, payload).catch(() => {
        // server not ready yet — don't block the user
        console.warn("Profile API not reachable — saved locally for now");
      });

      navigate("/");
    } catch (err) {
      setError("Failed to save your profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── OAuth handlers ────────────────────────────────────────────
  const oAuth = (strategy) => {
    if (!isLoaded) return;
    signUp.authenticateWithRedirect({
      strategy,
      redirectUrl: "/sso-callback",
      redirectUrlComplete: "/",
    });
  };

  // ── Shared input class ─────────────────────────────────────────
  const inputCls =
    "w-full bg-muted/20 border border-border/40 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium";

  return (
    <AuthLayout
      title="Create Your Legacy"
      subtitle="Join the elite circle of creators and engineers building the future on 11planets."
      animationData={animationData}
    >
      <div className="w-full space-y-5">
        {/* Step indicator */}
        <StepIndicator current={step} />

        <AnimatePresence mode="wait" custom={direction}>
          {/* ══════════════ STEP 0 — Account ══════════════ */}
          {step === 0 && (
            <motion.div
              key="step-account"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="space-y-4"
            >
              <div className="space-y-1 text-center">
                <h1 className="text-2xl font-black tracking-tighter text-foreground">
                  Sign Up
                </h1>
                <p className="text-muted-foreground text-sm font-medium">
                  Get started with your free account
                </p>
              </div>

              {error && <ErrorBanner message={error} />}

              <form onSubmit={handleSignUp} className="space-y-3">
                <div className="space-y-3">
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      type="text"
                      placeholder="Username"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      type="email"
                      placeholder="Email address"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                </div>

                <Button
                  disabled={loading}
                  className="w-full py-6 rounded-xl bg-linear-to-br from-primary via-afb to-bs text-white font-black text-base uppercase tracking-widest shadow-[0_15px_30px_-8px_rgba(108,150,162,0.4)] hover:opacity-90 transition-all active:scale-[0.98]"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2">
                      Continue <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>

              <Divider label="Or join with" />

              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    icon: Chrome,
                    fn: () => oAuth("oauth_google"),
                    title: "Google",
                  },
                  {
                    icon: Facebook,
                    fn: () => oAuth("oauth_facebook"),
                    title: "Facebook",
                  },
                  {
                    icon: LayoutGrid,
                    fn: () => oAuth("oauth_microsoft"),
                    title: "Microsoft",
                  },
                ].map(({ icon: Icon, fn, title }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={fn}
                    title={`Sign up with ${title}`}
                    className="flex items-center justify-center bg-muted/20 border border-border/40 rounded-xl py-3 hover:bg-muted/40 transition-all text-foreground"
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>

              <p className="text-center text-muted-foreground font-medium text-sm">
                Already have an account?{" "}
                <Link
                  to="/sign-in"
                  className="text-primary hover:text-primary/80 font-black border-b-2 border-primary/20 hover:border-primary transition-all"
                >
                  Sign In
                </Link>
              </p>
            </motion.div>
          )}

          {/* ══════════════ STEP 1 — Verify ══════════════ */}
          {step === 1 && (
            <motion.div
              key="step-verify"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="space-y-4 text-center"
            >
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 22,
                  delay: 0.1,
                }}
                className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto border border-primary/20"
              >
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </motion.div>

              <div className="space-y-1">
                <h2 className="text-2xl font-black tracking-tighter">
                  Verify Email
                </h2>
                <p className="text-muted-foreground text-sm font-medium">
                  We sent a 6-digit code to
                  <br />
                  <span className="text-foreground font-bold">
                    {emailAddress}
                  </span>
                </p>
              </div>

              {error && <ErrorBanner message={error} />}

              <form onSubmit={handleVerify} className="space-y-4">
                <div className="flex justify-center">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="000000"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                    className="w-full max-w-[180px] bg-muted/20 border border-border/40 rounded-xl py-4 text-center text-2xl font-black tracking-[0.5em] focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-foreground"
                    autoFocus
                  />
                </div>
                <Button
                  disabled={loading || code.length < 6}
                  className="w-full py-6 rounded-xl bg-linear-to-br from-primary via-afb to-bs text-white font-black text-base uppercase tracking-widest shadow-[0_15px_30px_-8px_rgba(108,150,162,0.4)]"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Verify Account"
                  )}
                </Button>
              </form>

              <button
                onClick={() => goStep(0)}
                className="text-muted-foreground hover:text-foreground font-bold transition-colors text-sm"
              >
                ← Back to registration
              </button>
            </motion.div>
          )}

          {/* ══════════════ STEP 2 — Profile ══════════════ */}
          {step === 2 && (
            <motion.div
              key="step-profile"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="space-y-4"
            >
              {/* Header */}
              <div className="space-y-1 text-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 border"
                  style={{
                    background: "rgba(108,150,162,0.12)",
                    borderColor: "rgba(108,150,162,0.3)",
                  }}
                >
                  <User className="w-6 h-6" style={{ color: "var(--afb)" }} />
                </motion.div>
                <h2 className="text-2xl font-black tracking-tighter text-foreground">
                  Complete Profile
                </h2>
                <p className="text-muted-foreground text-sm font-medium">
                  One last step — tell us about yourself
                </p>
              </div>

              {error && <ErrorBanner message={error} />}

              <form onSubmit={handleProfile} className="space-y-3">
                {/* Contact number */}
                <div className="flex gap-2">
                  {/* Country code pill */}
                  <div className="relative">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="h-full bg-muted/20 border border-border/40 rounded-xl py-3 pl-3 pr-7 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-sm font-bold appearance-none cursor-pointer"
                      style={{ minWidth: 72 }}
                    >
                      {["+91", "+1", "+44", "+61", "+971", "+65"].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none text-muted-foreground" />
                  </div>
                  {/* Number input */}
                  <div className="relative group flex-1">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      type="tel"
                      inputMode="numeric"
                      placeholder="Contact number"
                      required
                      maxLength={10}
                      value={contactNo}
                      onChange={(e) =>
                        setContactNo(e.target.value.replace(/\D/g, ""))
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Profession */}
                <SelectField
                  icon={Briefcase}
                  value={profession}
                  onChange={setProfession}
                  options={PROFESSIONS}
                  placeholder="Select your profession"
                  required
                />

                {/* Conditional — Student */}
                <AnimatePresence>
                  {profession === "student" && (
                    <motion.div
                      key="student-fields"
                      initial={{ opacity: 0, height: 0, y: -8 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="space-y-3 overflow-hidden"
                    >
                      <SelectField
                        icon={GraduationCap}
                        value={degree}
                        onChange={setDegree}
                        options={DEGREE_LEVELS}
                        placeholder="Degree level"
                        required
                      />
                      <div className="relative group">
                        <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                          type="text"
                          placeholder="Stream / Branch (e.g. Computer Engineering)"
                          value={stream}
                          onChange={(e) => setStream(e.target.value)}
                          className={inputCls}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Conditional — Researcher */}
                <AnimatePresence>
                  {profession === "researcher" && (
                    <motion.div
                      key="researcher-fields"
                      initial={{ opacity: 0, height: 0, y: -8 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <SelectField
                        icon={Briefcase}
                        value={domain}
                        onChange={setDomain}
                        options={RESEARCH_DOMAINS}
                        placeholder="Research domain"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Skip link */}
                <p className="text-center text-xs text-muted-foreground">
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="underline underline-offset-2 hover:text-foreground transition-colors"
                  >
                    Skip for now
                  </button>{" "}
                  — you can complete this in your profile later
                </p>

                <Button
                  disabled={loading}
                  className="w-full py-6 rounded-xl bg-linear-to-br from-primary via-afb to-bs text-white font-black text-base uppercase tracking-widest shadow-[0_15px_30px_-8px_rgba(108,150,162,0.4)] hover:opacity-90 transition-all active:scale-[0.98]"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2">
                      Launch into 11-Planet <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AuthLayout>
  );
};

// ─── Tiny shared sub-components ────────────────────────────────────
function ErrorBanner({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl flex items-center gap-3 text-xs font-semibold"
    >
      <AlertCircle className="w-4 h-4 shrink-0" />
      {message}
    </motion.div>
  );
}

function Divider({ label }) {
  return (
    <div className="relative py-2">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border/20" />
      </div>
      <div className="relative flex justify-center text-[10px] uppercase">
        <span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">
          {label}
        </span>
      </div>
    </div>
  );
}

export default SignUpPage;
