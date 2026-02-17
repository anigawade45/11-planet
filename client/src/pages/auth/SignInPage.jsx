import React, { useEffect, useState } from 'react';
import { useSignIn, useClerk } from "@clerk/clerk-react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import { useTheme } from "@/context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, ArrowRight, Chrome, Facebook, LayoutGrid, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const SignInPage = () => {
    const { theme } = useTheme();
    const { isLoaded, signIn, setActive } = useSignIn();
    const clerk = useClerk();
    const navigate = useNavigate();

    const [emailAddress, setEmailAddress] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch('https://lottie.host/163d6993-24b0-4187-b1b7-db55d2095ae3/ZlJ3HnTRkz.json')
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
            const result = await signIn.create({
                identifier: emailAddress,
                password,
            });

            if (result.status === "complete") {
                await setActive({ session: result.createdSessionId });
                navigate("/");
            } else {
                console.log(result);
            }
        } catch (err) {
            setError(err.errors[0]?.longMessage || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    const signInWithGoogle = () => {
        if (!isLoaded) return;
        signIn.authenticateWithRedirect({
            strategy: "oauth_google",
            redirectUrl: "/sso-callback",
            redirectUrlComplete: "/"
        });
    };
    const signInWithMicrosoft = () => {
        if (!isLoaded) return;
        signIn.authenticateWithRedirect({
            strategy: "oauth_microsoft",
            redirectUrl: "/sso-callback",
            redirectUrlComplete: "/"
        });
    };
    const signInWithFacebook = () => {
        if (!isLoaded) return;
        signIn.authenticateWithRedirect({
            strategy: "oauth_facebook",
            redirectUrl: "/sso-callback",
            redirectUrlComplete: "/"
        });
    };

    return (
        <AuthLayout
            title="Access Modernity"
            subtitle="Log in to your stellar dashboard and continue building the next generation of web experiences."
            animationData={animationData}
        >
            <div className="w-full space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <div className="space-y-1 text-center">
                        <h1 className="text-2xl font-black tracking-tighter text-foreground text-center">Sign In</h1>
                        <p className="text-muted-foreground text-sm font-medium text-center">Welcome back to 11planets</p>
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
                                    Sign In <ArrowRight className="w-4 h-4" />
                                </span>
                            )}
                        </Button>
                    </form>

                    <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border/20"></div>
                        </div>
                        <div className="relative flex justify-center text-[10px] uppercase">
                            <span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <button
                            type="button"
                            onClick={signInWithGoogle}
                            className="flex items-center justify-center bg-muted/20 border border-border/40 rounded-xl py-3 hover:bg-muted/40 transition-all text-foreground"
                            title="Sign in with Google"
                        >
                            <Chrome className="w-5 h-5" />
                        </button>
                        <button
                            type="button"
                            onClick={signInWithFacebook}
                            className="flex items-center justify-center bg-muted/20 border border-border/40 rounded-xl py-3 hover:bg-muted/40 transition-all text-foreground"
                            title="Sign in with Facebook"
                        >
                            <Facebook className="w-5 h-5 fill-current" />
                        </button>
                        <button
                            type="button"
                            onClick={signInWithMicrosoft}
                            className="flex items-center justify-center bg-muted/20 border border-border/40 rounded-xl py-3 hover:bg-muted/40 transition-all text-foreground"
                            title="Sign in with Microsoft"
                        >
                            <LayoutGrid className="w-5 h-5" />
                        </button>
                    </div>

                    <p className="text-center text-muted-foreground font-medium">
                        Don't have an account?{" "}
                        <Link to="/sign-up" className="text-primary hover:text-primary/80 font-black border-b-2 border-primary/20 hover:border-primary transition-all">
                            Sign Up
                        </Link>
                    </p>
                </motion.div>
            </div>
        </AuthLayout>
    );
};

export default SignInPage;
