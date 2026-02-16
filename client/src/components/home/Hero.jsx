import React from "react";
import { MoveRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import OrbitImages from "@/components/OrbitImages";
import SplitText from "@/components/SplitText";
import ShinyText from "@/components/ShinyText";
import RotatingText from "@/components/RotatingText";
import "@/css/hero.css";

const Hero = () => {
    const [setActivePlanet] = React.useState(null);
    const planets = [
        {
            name: "Nebula AI",
            color: "from-blue-400",
            url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop",
        },
        {
            name: "ML Core",
            color: "from-emerald-400",
            url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=200&h=200&fit=crop",
        },
        {
            name: "Cyber Shield",
            color: "from-red-400",
            url: "https://images.unsplash.com/photo-1517077304055-6e89abf0980d?w=200&h=200&fit=crop",
        },
        {
            name: "Quantum Rig",
            color: "from-violet-400",
            url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&h=200&fit=crop",
        },
        {
            name: "Data Stream",
            color: "from-sky-400",
            url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=200&h=200&fit=crop",
        },
        {
            name: "Bio-Tech",
            color: "from-green-400",
            url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=200&h=200&fit=crop",
        },
        {
            name: "Astro Connect",
            color: "from-orange-400",
            url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&h=200&fit=crop",
        },
        {
            name: "Neural Link",
            color: "from-pink-400",
            url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=200&h=200&fit=crop",
        },
        {
            name: "Cloud Forge",
            color: "from-indigo-400",
            url: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=200&h=200&fit=crop",
        },
        {
            name: "Robo-Grid",
            color: "from-amber-400",
            url: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=200&h=200&fit=crop",
        },
        {
            name: "Deep Edge",
            color: "from-teal-400",
            url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&h=200&fit=crop",
        },
    ];

    return (
        <main className="relative z-10 pt-24 pb-20 lg:pt-20 lg:pb-32 lg:h-screen lg:min-h-[850px] flex items-center overflow-hidden bg-background px-4 md:px-0">
            {/* Ambient Glow Spots */}
            <div className="absolute top-[-20%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-primary/20 blur-[100px] sm:blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-afb/10 blur-[100px] sm:blur-[120px] pointer-events-none"></div>

            <div className="max-w-full mx-auto px-4 md:px-12 lg:pl-32 w-full grid lg:grid-cols-2 gap-16 lg:gap-12 items-center relative z-20">
                {/* Left Side: Content */}
                <div className="max-w-xl mx-auto lg:mx-0 space-y-8 relative z-20 text-center lg:text-left flex flex-col items-center lg:items-start">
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

                    <p className="text-base sm:text-lg text-foreground/70 dark:text-cs leading-relaxed max-w-lg font-medium text-center lg:text-left">
                        <ShinyText
                            text="Accelerate your breakthrough with the 11P Ecosystem. We provide the infrastructure for enterprise research and student projects across 11 inter-connected technological planets."
                            disabled={false}
                            speed={3}
                            className="text-foreground/70 dark:text-cs"
                        />
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 pt-4 w-full sm:w-auto">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative group w-full sm:w-auto"
                        >
                            <Button
                                size="lg"
                                className="relative w-full px-6 sm:px-8 py-4 sm:py-6 h-auto rounded-full bg-white/5 dark:bg-[#39687a]/40 text-black dark:text-white font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-3 border border-white/10 overflow-hidden btn-reveal-fill shadow-xl"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Explore Solutions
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
                                className="relative w-full px-6 sm:px-8 py-4 sm:py-6 h-auto rounded-full bg-white/5 dark:bg-[#39687a]/40 text-black dark:text-white font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-3 border border-white/10 overflow-hidden btn-reveal-fill shadow-xl"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Get Support
                                    <MoveRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                                </span>
                            </Button>
                        </motion.div>
                    </div>
                </div>

                {/* Right Side: High-Performance Orbital System */}
                <div className="relative w-full aspect-square max-w-[500px] sm:max-w-lg lg:max-w-[800px] mx-auto select-none order-first lg:order-last">
                    <OrbitImages
                        images={planets.map((planet) => (
                            <div
                                className="relative group/planet w-full h-full"
                                key={planet.name}
                            >
                                <div
                                    className={cn(
                                        "w-full h-full rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 bg-dsb-1/80 backdrop-blur-md p-0.5 sm:p-1",
                                        "hover:border-primary/50 hover:shadow-[0_0_30px_rgba(55,128,246,0.3)]",
                                    )}
                                >
                                    <img
                                        src={planet.url}
                                        alt={planet.name}
                                        className="w-full h-full object-cover rounded-lg sm:rounded-xl grayscale-[0.5] hover:grayscale-0 transition-all duration-500"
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
                                        "absolute inset-0 rounded-xl sm:rounded-2xl bg-linear-to-br opacity-0 group-hover/planet:opacity-20 transition-opacity",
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
                        duration={50}
                        innerDuration={35}
                        itemSize={80} // Reduced for mobile, scale handles the rest
                        innerItemSize={60}
                        showPath={true}
                        pathClassName="text-black dark:text-white"
                        pathWidth={2}
                        paused={false}
                        centerContent={
                            <div className="relative z-50 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-linear-to-br from-dsb-1 to-black border border-primary/30 flex items-center justify-center shadow-[0_0_50px_rgba(55,128,246,0.3)]">
                                <span className="text-2xl sm:text-4xl font-bold text-white tracking-widest bg-clip-text text-transparent bg-linear-to-r from-white to-slate-400">
                                    11P
                                </span>
                                <div className="absolute inset-0 rounded-full bg-primary/5 blur-xl animate-pulse"></div>
                            </div>
                        }
                    />
                </div>
            </div>
        </main>
    );
};

export default Hero;
