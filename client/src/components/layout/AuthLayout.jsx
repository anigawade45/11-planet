import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import Lottie from 'lottie-react';
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const AuthLayout = ({ children, animationData, title, subtitle }) => {
    const { theme } = useTheme();

    return (
        <div className="auth-container">
            {/* Background Decorative Elements */}
            <div className="auth-noise-bg" />

            <div className={cn("auth-glow-blob top-[-10%] left-[-10%] bg-primary/20")} />
            <div className={cn("auth-glow-blob bottom-[-10%] right-[-10%] bg-bs/20")} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_70%)] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                    "auth-card",
                    theme === 'dark' ? "auth-card-dark" : "auth-card-light"
                )}
            >
                {/* Visual Side */}
                <div className={cn(
                    "hidden lg:flex flex-col items-center justify-center p-12 relative overflow-hidden border-r border-white/5",
                    theme === 'dark' ? "bg-muted/20" : "bg-primary/5"
                )}>
                    <div className="relative z-10 text-center space-y-8 max-w-sm">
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
                            className="w-full aspect-square max-w-[280px] mx-auto filter drop-shadow-[0_0_30px_rgba(108,150,162,0.4)]"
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
                            <h2 className="text-3xl font-black tracking-tighter bg-linear-to-b from-foreground to-foreground/50 bg-clip-text text-transparent uppercase">
                                {title}
                            </h2>
                            <p className="text-muted-foreground/80 text-sm font-medium leading-relaxed tracking-tight opacity-70">
                                {subtitle}
                            </p>
                        </div>
                    </div>

                    {/* Enhanced decorative shapes */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-bs/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl" />
                </div>

                {/* Form Side */}
                <div className="flex items-center justify-center p-5 md:p-10 lg:p-14 relative">
                    <div className="w-full max-w-[480px]">
                        {children}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthLayout;
