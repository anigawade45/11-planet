import React from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const AuthLayout = ({ children, animationData, title, subtitle }) => {
    const { theme } = useTheme();

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 pt-20 md:p-8 md:pt-24 bg-background overflow-hidden relative">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
            </div>

            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[140px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-bs/20 rounded-full blur-[140px] pointer-events-none animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_70%)] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                    "z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 rounded-[2rem] overflow-hidden border shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-all duration-500",
                    theme === 'dark'
                        ? "border-white/10 bg-black/40"
                        : "border-black/5 bg-white/80"
                )}
            >
                {/* Visual Side */}
                <div className={cn(
                    "hidden lg:flex flex-col items-center justify-center p-12 relative overflow-hidden",
                    theme === 'dark' ? "bg-muted/20" : "bg-primary/5"
                )}>
                    <div className="relative z-10 text-center space-y-8 max-w-md">
                        <motion.div
                            animate={{
                                y: [0, -10, 0],
                                rotate: [0, 1, 0, -1, 0]
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="w-full aspect-square max-w-[320px] mx-auto filter drop-shadow-[0_0_30px_rgba(108,150,162,0.4)]"
                        >
                            {animationData && (
                                <Lottie
                                    animationData={animationData}
                                    loop={true}
                                    className="w-full h-full"
                                />
                            )}
                        </motion.div>
                        <div className="space-y-3">
                            <h2 className="text-3xl font-black tracking-tighter bg-linear-to-b from-foreground to-foreground/50 bg-clip-text text-transparent">
                                {title}
                            </h2>
                            <p className="text-muted-foreground/80 text-lg font-medium leading-normal tracking-tight">
                                {subtitle}
                            </p>
                        </div>
                    </div>

                    {/* Enhanced decorative shapes */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-bs/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl" />
                </div>

                {/* Form Side */}
                <div className="flex items-center justify-center p-6 md:p-8 lg:p-10 relative">
                    <div className="w-full max-w-[380px]">
                        {children}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthLayout;
