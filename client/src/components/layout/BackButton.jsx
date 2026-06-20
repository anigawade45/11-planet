import { useEffect, useRef, useState } from "react";
import {
  motion, // eslint-disable-line no-unused-vars
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

// ─── Routes where the button should NOT appear ─────────────────────
const HIDDEN_ON = ["/", "/sign-in", "/sign-up", "/sso-callback"];

// ─── Magnetic pull strength ────────────────────────────────────────
const MAGNET_STRENGTH = 0.38;
const MAGNET_RADIUS = 80;

export default function BackButton() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const isHidden = HIDDEN_ON.includes(pathname);

  // Magnetic cursor tracking
  const btnRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  // Spring-physics magnetic offset
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.6 });

  // Arrow icon slides left on hover
  const arrowX = useSpring(useTransform(x, [-20, 0, 20], [-4, 0, 4]), {
    stiffness: 400,
    damping: 30,
  });

  // ── Magnetic mouse tracking ─────────────────────────────────────
  useEffect(() => {
    if (isHidden) return;

    const handleMouseMove = (e) => {
      const btn = btnRef.current;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MAGNET_RADIUS) {
        rawX.set(dx * MAGNET_STRENGTH);
        rawY.set(dy * MAGNET_STRENGTH);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHidden, rawX, rawY]);

  // Reset magnet when route changes
  useEffect(() => {
    rawX.set(0);
    rawY.set(0);
  }, [pathname, rawX, rawY]);

  // ── Ripple effect on click ──────────────────────────────────────
  const handleClick = (e) => {
    const btn = btnRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const id = Date.now();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;

    setRipples((prev) => [...prev, { id, x: rx, y: ry }]);
    setTimeout(
      () => setRipples((prev) => prev.filter((r) => r.id !== id)),
      600,
    );

    navigate(-1);
  };

  // ── Prefers-reduced-motion ──────────────────────────────────────
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Variants ───────────────────────────────────────────────────
  const containerVariants = {
    hidden: {
      opacity: 0,
      x: prefersReduced ? 0 : -56,
      scale: prefersReduced ? 1 : 0.7,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 320,
        damping: 26,
        mass: 0.8,
        delay: 0.12,
      },
    },
    exit: {
      opacity: 0,
      x: prefersReduced ? 0 : -40,
      scale: prefersReduced ? 1 : 0.75,
      transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
    },
  };

  // Orbit ring pulse on hover
  const ringVariants = {
    idle: { scale: 1, opacity: 0, transition: { duration: 0.3 } },
    hovered: {
      scale: 1.55,
      opacity: 0.45,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  // Second outer ring — slightly delayed
  const ring2Variants = {
    idle: { scale: 1, opacity: 0, transition: { duration: 0.3 } },
    hovered: {
      scale: 2.0,
      opacity: 0.2,
      transition: { duration: 0.5, ease: "easeOut", delay: 0.06 },
    },
  };

  // ── Tooltip ────────────────────────────────────────────────────
  const tooltipVariants = {
    hidden: { opacity: 0, x: -6, scale: 0.92, transition: { duration: 0.15 } },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1.0,
      transition: { duration: 0.2, ease: "easeOut" },
    },
  };

  const btnSize = 52;

  return (
    <AnimatePresence mode="wait">
      {!isHidden && (
        <motion.div
          key={`back-btn-${pathname}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{
            position: "fixed",
            bottom: 32,
            left: 32,
            zIndex: 9990,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          {/* ── Magnetic wrapper ───────────────────────────────── */}
          <motion.div
            style={{ x, y, display: "flex", alignItems: "center", gap: 10 }}
          >
            {/* ── Button ─────────────────────────────────────────── */}
            <motion.button
              ref={btnRef}
              onClick={handleClick}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => {
                setHovered(false);
                rawX.set(0);
                rawY.set(0);
              }}
              onMouseDown={() => setPressed(true)}
              onMouseUp={() => setPressed(false)}
              animate={{ scale: pressed ? 0.91 : 1 }}
              transition={{ type: "spring", stiffness: 600, damping: 30 }}
              aria-label="Go back"
              style={{
                position: "relative",
                width: btnSize,
                height: btnSize,
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
                overflow: "hidden",
                flexShrink: 0,
                // Glass base
                background: isDark
                  ? "rgba(3, 49, 76, 0.65)"
                  : "rgba(244, 249, 251, 0.75)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                // Border
                outline: isDark
                  ? "1px solid rgba(0, 224, 255, 0.22)"
                  : "1px solid rgba(57, 104, 122, 0.30)",
                // Glow
                boxShadow: hovered
                  ? isDark
                    ? "0 0 0 0px transparent, 0 8px 32px rgba(0,224,255,0.28), inset 0 1px 0 rgba(255,255,255,0.08)"
                    : "0 0 0 0px transparent, 0 8px 32px rgba(57,104,122,0.30), inset 0 1px 0 rgba(255,255,255,0.6)"
                  : isDark
                    ? "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)"
                    : "0 4px 20px rgba(57,104,122,0.15), inset 0 1px 0 rgba(255,255,255,0.8)",
                transition: "box-shadow 0.3s ease, outline-color 0.3s ease",
              }}
            >
              {/* Inner hover fill sweep */}
              <motion.div
                animate={{ scale: hovered ? 2.2 : 0, opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: isDark
                    ? "radial-gradient(circle, rgba(0,224,255,0.18) 0%, transparent 70%)"
                    : "radial-gradient(circle, rgba(57,104,122,0.15) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />

              {/* Ripples */}
              {ripples.map((r) => (
                <motion.span
                  key={r.id}
                  initial={{ scale: 0, opacity: 0.5 }}
                  animate={{ scale: 4, opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    borderRadius: "50%",
                    background: "rgba(0,224,255,0.35)",
                    width: btnSize * 0.6,
                    height: btnSize * 0.6,
                    left: r.x - btnSize * 0.3,
                    top: r.y - btnSize * 0.3,
                    pointerEvents: "none",
                  }}
                />
              ))}

              {/* Arrow icon */}
              <motion.div
                style={{
                  x: arrowX,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: "100%",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <ArrowLeft
                  size={20}
                  strokeWidth={2.2}
                  style={{
                    color: hovered
                      ? "#00E0FF"
                      : isDark
                        ? "rgba(255,255,255,0.85)"
                        : "var(--dsb-1)",
                    transition: "color 0.25s ease",
                    filter: hovered
                      ? "drop-shadow(0 0 6px rgba(0,224,255,0.8))"
                      : "none",
                  }}
                />
              </motion.div>
            </motion.button>

            {/* ── Orbit rings (expand on hover) ──────────────────── */}
            <motion.div
              variants={ringVariants}
              animate={hovered ? "hovered" : "idle"}
              style={{
                position: "absolute",
                width: btnSize,
                height: btnSize,
                borderRadius: "50%",
                border: "1px solid rgba(0,224,255,0.6)",
                pointerEvents: "none",
                left: 0,
                top: 0,
              }}
            />
            <motion.div
              variants={ring2Variants}
              animate={hovered ? "hovered" : "idle"}
              style={{
                position: "absolute",
                width: btnSize,
                height: btnSize,
                borderRadius: "50%",
                border: "1px solid rgba(0,224,255,0.4)",
                pointerEvents: "none",
                left: 0,
                top: 0,
              }}
            />

            {/* ── Tooltip ────────────────────────────────────────── */}
            <AnimatePresence>
              {hovered && (
                <motion.div
                  variants={tooltipVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  style={{
                    pointerEvents: "none",
                    whiteSpace: "nowrap",
                    padding: "5px 12px",
                    borderRadius: 8,
                    fontSize: 12,
                    fontFamily: '"Bricolage Grotesque", sans-serif',
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    color: isDark ? "rgba(255,255,255,0.88)" : "var(--dsb-1)",
                    background: isDark
                      ? "rgba(3,49,76,0.85)"
                      : "rgba(244,249,251,0.92)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: isDark
                      ? "1px solid rgba(0,224,255,0.18)"
                      : "1px solid rgba(57,104,122,0.22)",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
                  }}
                >
                  Go back
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
