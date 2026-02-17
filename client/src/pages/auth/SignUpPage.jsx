import React, { useEffect, useState } from 'react';
import { useSignUp, useClerk } from "@clerk/clerk-react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import { useTheme } from "@/context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Chrome, Facebook, LayoutGrid, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const SignUpPage = () => {
    const { theme } = useTheme();
    const { isLoaded, signUp, setActive } = useSignUp();
    const clerk = useClerk();
    const navigate = useNavigate();

    const [emailAddress, setEmailAddress] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [pendingVerification, setPendingVerification] = useState(false);
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch('https://lottie.host/355b51a7-8bf6-4d30-9532-7f4df2f91453/syI9zYqkM6.json')
            .then(res => res.json())
            .then(data => setAnimationData(data))
            .catch(err => console.error("Lottie fetch error:", err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isLoaded) return;
        setLoading(true);
        setError("");

        try {
            await signUp.create({
                emailAddress,
                password,
                username,
            });

            await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
            setPendingVerification(true);
        } catch (err) {
            setError(err.errors[0]?.longMessage || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const onPressVerify = async (e) => {
        e.preventDefault();
        if (!isLoaded) return;
        setLoading(true);

        try {
            const completeSignUp = await signUp.attemptEmailAddressVerification({ code });
            if (completeSignUp.status !== "complete") {
                console.log(JSON.stringify(completeSignUp, null, 2));
            }
            if (completeSignUp.status === "complete") {
                await setActive({ session: completeSignUp.createdSessionId });
                navigate("/");
            }
        } catch (err) {
            setError(err.errors[0]?.longMessage || "Invalid verification code.");
        } finally {
            setLoading(false);
        }
    };

    const signInWithGoogle = () => {
        if (!isLoaded) return;
        signUp.authenticateWithRedirect({
            strategy: "oauth_google",
            redirectUrl: "/sso-callback",
            redirectUrlComplete: "/"
        });
    };
    const signInWithMicrosoft = () => {
        if (!isLoaded) return;
        signUp.authenticateWithRedirect({
            strategy: "oauth_microsoft",
            redirectUrl: "/sso-callback",
            redirectUrlComplete: "/"
        });
    };
    const signInWithFacebook = () => {
        if (!isLoaded) return;
        signUp.authenticateWithRedirect({
            strategy: "oauth_facebook",
            redirectUrl: "/sso-callback",
            redirectUrlComplete: "/"
        });
    };

    return (
        <AuthLayout
            title="Create Your Legacy"
            subtitle="Join the elite circle of creators and engineers building the future on 11planets."
            animationData={animationData}
        >
            <div className="w-full space-y-6">
                <AnimatePresence mode="wait">
                    {!pendingVerification ? (
                        <motion.div
                            key="signup-form"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div className="space-y-1 text-center">
                                <h1 className="text-2xl font-black tracking-tighter text-foreground">Sign Up</h1>
                                <p className="text-muted-foreground text-sm font-medium">Get started with your free account</p>
                            </div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl flex items-center gap-3 text-xs font-semibold"
                                >
                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                    {error}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-3">
                                <div className="space-y-3">
                                    <div className="relative group">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <input
                                            type="text"
                                            placeholder="Username"
                                            required
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            className="w-full bg-muted/20 border border-border/40 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium"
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
                                            className="w-full bg-muted/20 border border-border/40 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium"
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
                                            className="w-full bg-muted/20 border border-border/40 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium"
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

                            <div className="relative py-2">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-border/20"></div>
                                </div>
                                <div className="relative flex justify-center text-[10px] uppercase">
                                    <span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">Or join with</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <button
                                    type="button"
                                    onClick={signInWithGoogle}
                                    className="flex items-center justify-center bg-muted/20 border border-border/40 rounded-xl py-3 hover:bg-muted/40 transition-all text-foreground"
                                    title="Sign up with Google"
                                >
                                    <Chrome className="w-5 h-5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={signInWithFacebook}
                                    className="flex items-center justify-center bg-muted/20 border border-border/40 rounded-xl py-3 hover:bg-muted/40 transition-all text-foreground"
                                    title="Sign up with Facebook"
                                >
                                    <Facebook className="w-5 h-5 fill-current" />
                                </button>
                                <button
                                    type="button"
                                    onClick={signInWithMicrosoft}
                                    className="flex items-center justify-center bg-muted/20 border border-border/40 rounded-xl py-3 hover:bg-muted/40 transition-all text-foreground"
                                    title="Sign up with Microsoft"
                                >
                                    <LayoutGrid className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-center text-muted-foreground font-medium">
                                Already have an account?{" "}
                                <Link to="/sign-in" className="text-primary hover:text-primary/80 font-black border-b-2 border-primary/20 hover:border-primary transition-all">
                                    Sign In
                                </Link>
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="verification-form"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-4 text-center"
                        >
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8 text-primary" />
                            </div>
                            <div className="space-y-1">
                                <h2 className="text-2xl font-black tracking-tighter">Verify Email</h2>
                                <p className="text-muted-foreground text-sm font-medium">
                                    We've sent a 6-digit code to <br />
                                    <span className="text-foreground font-bold">{emailAddress}</span>
                                </p>
                            </div>

                            <form onSubmit={onPressVerify} className="space-y-4">
                                <div className="flex justify-center">
                                    <input
                                        type="text"
                                        maxLength={6}
                                        placeholder="000000"
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        className="w-full max-w-[180px] bg-muted/20 border border-border/40 rounded-xl py-4 text-center text-2xl font-black tracking-[0.5em] focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-foreground"
                                    />
                                </div>

                                <Button
                                    disabled={loading}
                                    className="w-full py-6 rounded-xl bg-linear-to-br from-primary via-afb to-bs text-white font-black text-base uppercase tracking-widest shadow-[0_15px_30px_-8px_rgba(108,150,162,0.4)]"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Account"}
                                </Button>
                            </form>

                            <button
                                onClick={() => setPendingVerification(false)}
                                className="text-muted-foreground hover:text-foreground font-bold transition-colors"
                            >
                                ← Back to registration
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </AuthLayout>
    );
};

export default SignUpPage;
