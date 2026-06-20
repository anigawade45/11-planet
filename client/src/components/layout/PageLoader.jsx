import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { useLocation } from "react-router-dom";

// ─── Planet ring config ───────────────────────────────────────────
const RINGS = [
  { r: 38, size: 7, dur: 2.2, offset: 0, color: "#00E0FF" },
  { r: 60, size: 5, dur: 3.4, offset: 0.6, color: "#6c96a2" },
  { r: 82, size: 9, dur: 2.8, offset: 1.1, color: "#39687a" },
  { r: 104, size: 4, dur: 4.0, offset: 0.3, color: "#6c96a2" },
  { r: 126, size: 6, dur: 3.1, offset: 1.8, color: "#00E0FF" },
];

// ─── Canvas star field ─────────────────────────────────────────────
function useStarField(canvasRef, active) {
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.4 + Math.random() * 1.4,
      op: 0.1 + Math.random() * 0.7,
      spd: 0.003 + Math.random() * 0.008,
      dir: Math.random() > 0.5 ? 1 : -1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      stars.forEach((s) => {
        s.op += s.spd * s.dir;
        if (s.op > 0.85 || s.op < 0.08) s.dir *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.op})`;
        ctx.fill();
      });
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(rafRef.current);
  }, [active, canvasRef]);
}

// ─── Orbital dot ───────────────────────────────────────────────────
function OrbitDot({ r, size, dur, offset, color }) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ width: "100%", height: "100%" }}
      animate={{ rotate: 360 }}
      transition={{
        duration: dur,
        repeat: Infinity,
        ease: "linear",
        delay: -offset,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: color,
          transform: `translate(-50%, -50%) translateX(${r}px)`,
          boxShadow: `0 0 ${size * 2}px ${color}`,
        }}
      />
    </motion.div>
  );
}

// ─── Main loader overlay ───────────────────────────────────────────
export function LoaderOverlay({ isVisible }) {
  const canvasRef = useRef(null);
  useStarField(canvasRef, isVisible);

  // Letter stagger for "11 PLANETS"
  const brand = "11 PLANETS";
  const letters = brand.split("");

  const overlay = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.25, ease: "easeOut" } },
    exit: {
      opacity: 0,
      transition: { duration: 0.35, ease: "easeIn", delay: 0.1 },
    },
  };

  const letterVariants = {
    initial: { opacity: 0, y: 14 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.18 + i * 0.04,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    exit: (i) => ({
      opacity: 0,
      y: -10,
      transition: { delay: i * 0.025, duration: 0.22, ease: "easeIn" },
    }),
  };

  const ringSize = RINGS[RINGS.length - 1].r * 2 + 30;

  return (
    <motion.div
      key="page-loader"
      variants={overlay}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--dsb-1)",
        overflow: "hidden",
      }}
    >
      {/* star field canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />

      {/* ambient glow blobs */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "15%",
          width: 360,
          height: 360,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(57,104,122,0.18) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "10%",
          width: 280,
          height: 280,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,224,255,0.10) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      {/* orbit system */}
      <div
        style={{
          position: "relative",
          width: ringSize,
          height: ringSize,
          marginBottom: 40,
        }}
      >
        {/* orbit ring tracks */}
        {RINGS.map((ring, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: ring.r * 2,
              height: ring.r * 2,
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              border: `0.5px solid rgba(57,104,122,${0.12 + i * 0.04})`,
            }}
          />
        ))}

        {/* orbiting dots */}
        {RINGS.map((ring, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: ring.r * 2,
              height: ring.r * 2,
              transform: "translate(-50%, -50%)",
            }}
          >
            <OrbitDot {...ring} />
          </div>
        ))}

        {/* centre hub — pulsing core */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 35% 35%, #00E0FF, #39687a)",
              boxShadow:
                "0 0 16px rgba(0,224,255,0.7), 0 0 40px rgba(0,224,255,0.3)",
            }}
          />
        </div>
      </div>

      {/* brand name — letter-by-letter */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 0,
          overflow: "hidden",
        }}
      >
        {letters.map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={letterVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
              display: "inline-block",
              fontFamily: '"Bricolage Grotesque", sans-serif',
              fontSize: char === " " ? 10 : 22,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#ffffff",
              minWidth: char === " " ? 10 : "auto",
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* loading bar */}
      <div
        style={{
          marginTop: 20,
          width: 140,
          height: 2,
          borderRadius: 2,
          background: "rgba(57,104,122,0.3)",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 0.2,
          }}
          style={{
            width: "60%",
            height: "100%",
            background:
              "linear-gradient(90deg, transparent, #00E0FF, transparent)",
            borderRadius: 2,
          }}
        />
      </div>
    </motion.div>
  );
}

// ─── Public API — wrap your <Routes> with this ──────────────────────
export default function PageLoader({ children }) {
  const location = useLocation();
  const prevPath = useRef(location.pathname);
  const [show, setShow] = useState(false);

  // Respect prefers-reduced-motion
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (prefersReduced) return;
    if (location.pathname === prevPath.current) return;

    prevPath.current = location.pathname;
    const animationFrame = requestAnimationFrame(() => {
      setShow(true);
    });

    const timer = setTimeout(() => setShow(false), 750);
    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(timer);
    };
  }, [location.pathname, prefersReduced]);

  return (
    <>
      <AnimatePresence mode="wait">
        {show && <LoaderOverlay isVisible={show} />}
      </AnimatePresence>
      {children}
    </>
  );
}
