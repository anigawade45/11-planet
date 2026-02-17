import React from "react";
import { Users, Zap, Code2 } from "lucide-react";
import { motion, useInView, animate } from "framer-motion";
import "@/css/counter.css"

const AnimatedNumber = ({ value, suffix = "", prefix = "" }) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  React.useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => setCount(Math.floor(latest)),
      });
      return () => controls.stop();
    } else {
      setCount(0); // Reset to 0 when out of view so it repeats from start
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Counter = () => {
  const stats = [
    {
      icon: <Zap className="w-7 h-7 md:w-9 md:h-9" />,
      value: 150,
      suffix: "+",
      label: "PROJECTS DELIVERED",
    },
    {
      icon: <Users className="w-7 h-7 md:w-9 md:h-9" />,
      value: 80,
      suffix: "+",
      label: "HAPPY CLIENTS",
    },
    {
      icon: <Code2 className="w-7 h-7 md:w-9 md:h-9" />,
      value: 25,
      suffix: "+",
      label: "TECHNOLOGIES",
    },
  ];

  return (
    <section className="counter-section">
      {/* Background Decorative Wave/Gradient */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="counter-bg-gradient from-[#031F30] via-[#03314C] to-[#031F30] dark:from-[#F4F9FB] dark:via-white dark:to-[#F4F9FB] opacity-100"></div>

        {/* SVG Curve for same-to-same look */}
        <svg
          className="absolute -bottom-1 left-0 w-full h-32 md:h-48 opacity-20 dark:opacity-10"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            className="text-[#39687A] dark:text-[#6C96A2]"
            fillOpacity="1"
            d="M0,192L80,202.7C160,213,320,235,480,224C640,213,800,171,960,149.3C1120,128,1280,128,1360,128L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          ></path>
        </svg>

        <div className="absolute top-0 left-1/4 w-px h-full bg-linear-to-b from-transparent via-white/5 dark:via-black/5 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-linear-to-b from-transparent via-white/5 dark:via-black/5 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="text-center text-white dark:text-[#031F30] text-base sm:text-lg md:text-xl lg:text-2xl font-black mb-10 md:mb-12 tracking-widest flex items-center justify-center gap-2 drop-shadow-sm transition-colors duration-500"
        >
          OUR GLOBAL IMPACT & REACH{" "}
          <span className="text-bs dark:text-afb animate-pulse drop-shadow-[0_0_8px_rgba(57,104,122,0.5)]">
            ✨
          </span>
        </motion.h2>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-8 items-start justify-items-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="stat-card-base group"
            >
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mb-1 md:mb-2">
                <div className="stat-icon-wrapper">
                  <div className="text-white/90 dark:text-[#031F30]/80">
                    {/* Responsive icon size */}
                    {React.cloneElement(stat.icon, {
                      className: "w-5 h-5 min-[375px]:w-6 min-[375px]:h-6 sm:w-7 sm:h-7 md:w-9 md:h-9"
                    })}
                  </div>
                </div>
                <div className="text-xl min-[375px]:text-2xl sm:text-3xl lg:text-4xl font-black text-white dark:text-[#031F30] tracking-tighter sm:tracking-tight flex items-baseline gap-0.5 sm:gap-1 transition-colors duration-500">
                  {stat.isStatic ? (
                    stat.displayValue
                  ) : (
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  )}
                </div>
              </div>
              <div className="stat-label text-[#8E9CAB] dark:text-[#39687A]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Counter;
