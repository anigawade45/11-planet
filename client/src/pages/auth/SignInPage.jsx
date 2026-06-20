import { useEffect, useState } from 'react';
import { useSignIn } from "@clerk/clerk-react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { z } from "zod";
import { Mail, Lock, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const signInSchema = z.object({
    emailAddress: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

import registrationAnimation from "@/assets/lotties-animations/animations/12345.json";

const SignInPage = () => {
    const { isLoaded, signIn, setActive } = useSignIn();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [emailAddress, setEmailAddress] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        setAnimationData(registrationAnimation);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isLoaded) return;

        setError("");

        const validation = signInSchema.safeParse({ emailAddress, password });
        if (!validation.success) {
            setError(validation.error.issues?.[0]?.message || "Validation error");
            return;
        }

        setLoading(true);
        try {
            const result = await signIn.create({
                identifier: emailAddress,
                password,
            });

            if (result.status === "complete") {
                await setActive({ session: result.createdSessionId });
                const redirectUrl = searchParams.get("redirect") || "/";
                navigate(redirectUrl);
            }
        } catch (err) {
            setError(err.errors[0]?.longMessage || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    const oAuth = (strategy) => {
        if (!isLoaded) return;
        const redirectUrl = searchParams.get("redirect") || "/";
        signIn.authenticateWithRedirect({
            strategy,
            redirectUrl: "/sso-callback",
            redirectUrlComplete: redirectUrl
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
                    className="space-y-5"
                >
                    <div className="space-y-1 text-center">
                        <h1 className="text-2xl font-black tracking-tighter uppercase leading-tight bg-linear-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">Sign In</h1>
                        <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Welcome back to 11planets</p>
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

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-3.5">
                            <div className="space-y-1.5">
                                <Label htmlFor="email" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Email Address</Label>
                                <div className="relative group">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="alex@sci.org"
                                        required
                                        value={emailAddress}
                                        onChange={(e) => setEmailAddress(e.target.value)}
                                        className="pl-9 h-9 text-sm rounded-lg"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="password" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Password</Label>
                                <div className="relative group">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="pl-9 h-9 text-sm rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>

                        <Button
                            disabled={loading}
                            className="w-full h-10 rounded-lg bg-[#6c96a2] hover:bg-[#6c96a2]/90 text-white font-black text-xs uppercase tracking-[0.2em] shadow-lg transition-all active:scale-[0.98]"
                        >
                            {loading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    Login Session <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                            )}
                        </Button>
                    </form>

                    <div className="relative py-2.5 flex items-center gap-3">
                        <Separator className="flex-1 opacity-50" />
                        <span className="text-[9px] font-black uppercase text-muted-foreground tracking-widest whitespace-nowrap opacity-60">Nexus Authentication</span>
                        <Separator className="flex-1 opacity-50" />
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => oAuth("oauth_google")}
                        className="w-full rounded-lg border-[#6c96a2]/20 hover:bg-[#6c96a2]/5 h-9 flex items-center justify-center gap-2"
                        title="Sign in with Google"
                    >
                        <FcGoogle className="w-4 h-4" />
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Continue with Google</span>
                    </Button>

                    <p className="text-center text-muted-foreground font-bold text-[10px] tracking-tight uppercase opacity-70">
                        New to the legacy?{" "}
                        <Link to="/sign-up" className="text-primary hover:underline font-black ml-1">
                            Sign Up
                        </Link>
                    </p>
                </motion.div>
            </div>
        </AuthLayout>
    );
};

export default SignInPage;
