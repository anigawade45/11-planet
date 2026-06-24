import { useEffect, useState } from 'react';
import { useSignIn } from "@clerk/clerk-react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import AuthLayout from "@/components/layout/AuthLayout";
import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { z } from "zod";
import { Separator } from "@/components/ui/separator";

// Modular Subcomponents
import SignInForm from "@/features/auth/components/SignInForm";
import OAuthButton from "@/features/auth/components/OAuthButton";
import ErrorBanner from "@/features/auth/components/ErrorBanner";

import registrationAnimation from "@/assets/lotties-animations/animations/12345.json";

const signInSchema = z.object({
    emailAddress: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

import useSEO from '@/hooks/useSEO';

const SignInPage = () => {
    useSEO('Sign In', 'Sign in to your 11-Planet student dashboard to track your courses, internships, and student project applications.');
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

                    {error && <ErrorBanner message={error} />}

                    <SignInForm
                        emailAddress={emailAddress}
                        setEmailAddress={setEmailAddress}
                        password={password}
                        setPassword={setPassword}
                        loading={loading}
                        onSubmit={handleSubmit}
                    />

                    <div className="relative py-2.5 flex items-center gap-3">
                        <Separator className="flex-1 opacity-50" />
                        <span className="text-[9px] font-black uppercase text-muted-foreground tracking-widest whitespace-nowrap opacity-60">Nexus Authentication</span>
                        <Separator className="flex-1 opacity-50" />
                    </div>

                    <OAuthButton
                        onClick={() => oAuth("oauth_google")}
                        label="Continue with Google"
                        title="Sign in with Google"
                    />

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
