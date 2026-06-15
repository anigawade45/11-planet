import React, { useRef, useState, useEffect } from "react";
import { MoveRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import OrbitImages from "@/components/OrbitImages";
import SplitText from "@/components/SplitText";
import ShinyText from "@/components/ShinyText";
import RotatingText from "@/components/RotatingText";
import StarField from '@/components/shared/StarField'
import "@/css/hero.css";
import { useNavigate } from "react-router-dom";

import { planets } from "@/data/planets";

const Hero = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const navigate = useNavigate();

    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setIsReady(true), 1000);
        return () => clearTimeout(t);
    }, []);

    const springConfig = { damping: 25, stiffness: 150 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);

    const frame = useRef(null);

    const handleMouseMove = (e) => {
        if (frame.current) return;

        frame.current = requestAnimationFrame(() => {
            const { clientX, clientY } = e;
            const width = window.innerWidth;
            const height = window.innerHeight;
            const x = (clientX / width) - 0.5;
            const y = (clientY / height) - 0.5;
            mouseX.set(x);
            mouseY.set(y);

            frame.current = null;
        });
    };

    const isDesktop = typeof window !== "undefined" && window.innerWidth > 1024;

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <main
            className="relative z-10 pt-24 pb-20 lg:pt-20 lg:pb-32 lg:h-screen lg:min-h-[850px] flex items-center overflow-hidden bg-transparent px-4 md:px-0"
            onMouseMove={isDesktop ? handleMouseMove : undefined}
        >
            {/* Ambient Glow Spots */}
            <div className="absolute top-[-20%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-primary/20 blur-[100px] sm:blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-afb/10 blur-[100px] sm:blur-[120px] pointer-events-none"></div>

            <div className="max-w-full mx-auto px-4 md:px-12 lg:pl-32 w-full grid lg:grid-cols-2 gap-16 lg:gap-12 items-center relative z-20">
                {/* Left Side: Content */}
                <div className="max-w-xl mx-auto lg:mx-0 space-y-8 relative z-20 text-center lg:text-left flex flex-col items-center lg:items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-black leading-[0.9] sm:leading-[0.85] tracking-tighter dark:text-white text-black">
                            <SplitText
                                text="Transforming"
                                className="block"
                                delay={30}
                                from={{ opacity: 0, y: 40 }}
                                to={{ opacity: 1, y: 0 }}
                            />
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 md:gap-x-6">
                                <SplitText
                                    text="Ideas Into"
                                    className="inline"
                                    delay={50}
                                    from={{ opacity: 0, y: 40 }}
                                    to={{ opacity: 1, y: 0 }}
                                />
                                <RotatingText
                                    texts={["Technology", "Excellence", "Innovation", "Solution"]}
                                    mainClassName="dark:text-white text-black inline-flex"
                                    staggerDuration={0.03}
                                    splitBy="characters"
                                    rotationInterval={2000}
                                    animate={{ y: 0, opacity: 1 }}
                                    initial={{ y: "100%", opacity: 0 }}
                                    exit={{ y: "-100%", opacity: 0 }}
                                />
                            </div>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <p className="text-base sm:text-lg text-foreground/70 dark:text-cs leading-relaxed max-w-lg font-medium text-center lg:text-left">
                            <ShinyText
                                text="Accelerate your breakthrough with the 11P Ecosystem. We provide the infrastructure for enterprise research and student projects across 11 inter-connected technological planets."
                                disabled={false}
                                speed={3}
                                className="text-foreground/70 dark:text-cs"
                            />
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-3 sm:gap-5 pt-4 w-full sm:w-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative group w-full sm:w-auto"
                        >
                            <Button
                                size="lg"
                                onClick={() => navigate('/courses')}
                                className="relative w-full px-6 sm:px-8 py-4 sm:py-6 h-auto rounded-full bg-white/5 dark:bg-[#39687a]/40 text-black dark:text-white font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-3 border border-white/10 overflow-hidden btn-reveal-fill shadow-xl"
                                aria-label="Explore Courses"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Explore Courses
                                    <MoveRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                                </span>
                            </Button>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative group w-full sm:w-auto"
                        >
                            <Button
                                size="lg"
                                onClick={() => navigate('/internships')}
                                className="relative w-full px-6 sm:px-8 py-4 sm:py-6 h-auto rounded-full bg-white/5 dark:bg-[#39687a]/40 text-black dark:text-white font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-3 border border-white/10 overflow-hidden btn-reveal-fill shadow-xl"
                                aria-label="Get Internship"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Get Internship
                                    <MoveRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                                </span>
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Right Side: High-Performance Orbital System */}
                <motion.div
                    className="relative w-full aspect-square max-w-[500px] sm:max-w-lg lg:max-w-[800px] mx-auto select-none order-first lg:order-last"
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                        perspective: 1000
                    }}
                >
                    <OrbitImages
                        images={planets.map((planet) => (
                            <div
                                className="relative group/planet w-full h-full orbit-item"
                                key={planet.name}
                            >
                                <div
                                    className={cn(
                                        "w-full h-full rounded-full overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 bg-dsb-1/80 backdrop-blur-md p-0.5 sm:p-1",
                                        "hover:border-primary/50 hover:shadow-[0_0_30px_rgba(55,128,246,0.3)]",
                                    )}
                                >
                                    <img
                                        src={planet.url}
                                        alt={`Planet representing ${planet.name}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover rounded-full grayscale-[0.5] hover:grayscale-0 transition-all duration-500"
                                    />
                                </div>
                                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/planet:opacity-100 transition-all duration-300 pointer-events-none z-50">
                                    <div className="glass-panel px-3 py-1 rounded-full whitespace-nowrap">
                                        <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-white">
                                            {planet.name}
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className={cn(
                                        "absolute inset-0 rounded-full bg-linear-to-br opacity-0 group-hover/planet:opacity-20 transition-opacity",
                                        planet.color,
                                        "to-transparent",
                                    )}
                                ></div>
                            </div>
                        ))}
                        responsive
                        baseWidth={800}
                        radiusX={320}
                        radiusY={320}
                        radiusXInner={190}
                        radiusYInner={190}
                        radiusXMid={255}
                        radiusYMid={255}
                        duration={50}
                        innerDuration={35}
                        midDuration={42}
                        itemSize={80} // Reduced for mobile, scale handles the rest
                        innerItemSize={60}
                        midItemSize={70}
                        showPath={true}
                        pathClassName="text-black dark:text-white"
                        pathWidth={2}
                        paused={!isReady}
                        centerContent={
                            <motion.div
                                className="relative z-50 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-linear-to-br from-dsb-1 to-black border border-primary/30 flex items-center justify-center shadow-[0_0_50px_rgba(55,128,246,0.3)]"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            >
                                <span className="text-2xl sm:text-4xl font-bold tracking-widest bg-clip-text text-transparent bg-linear-to-r from-white to-slate-400">
                                    11P
                                </span>
                                <div className="absolute inset-0 rounded-full bg-primary/5 blur-xl animate-pulse"></div>
                            </motion.div>
                        }
                    />
                </motion.div>
            </div>
        </main>
    );
};

export default Hero;
