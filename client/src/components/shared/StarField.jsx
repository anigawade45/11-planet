// ─────────────────────────────────────────────────────────────────
//  StarField
//  Canvas-based animated star background.
//
//  PLACEMENT: First child inside Hero's <main> wrapper.
//  The Hero <main> is already `relative overflow-hidden` — StarField
//  sits absolute inset-0 z-0 so everything else renders above it.
//
//  BEHAVIOUR:
//    • Dark mode only — clears canvas instantly in light mode
//    • 160 stars with random position, size, opacity, twinkle speed
//    • Each star pulses (opacity oscillates) independently
//    • Stars drift downward slowly — reset to top when off screen
//    • Lenis scroll progress adds a subtle parallax layer shift
//    • cancelAnimationFrame cleanup on unmount — no memory leaks
//    • prefers-reduced-motion: disables drift, keeps static stars
//
//  USAGE in Hero.jsx:
//    import StarField from '@/components/shared/StarField'
//    // First child inside <main>:
//    <StarField />
// ─────────────────────────────────────────────────────────────────
import { useEffect, useRef, useCallback } from "react";
import { useTheme } from "@/context/ThemeContext";

// ─── Star factory ─────────────────────────────────────────────────
function makeStar(W, H) {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.3 + Math.random() * 1.6, // radius 0.3–1.9px
    baseOp: 0.15 + Math.random() * 0.6, // base opacity
    op: 0.15 + Math.random() * 0.6, // current opacity
    twinkleSpeed: 0.004 + Math.random() * 0.01, // twinkle rate
    twinkleDir: Math.random() > 0.5 ? 1 : -1, // twinkle direction
    driftSpeed: 0.06 + Math.random() * 0.14, // downward drift px/frame
    // subtle horizontal drift for depth
    driftX: (Math.random() - 0.5) * 0.04,
  };
}

export default function StarField() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const starsRef = useRef([]);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Check reduced motion once
  const prefersReduced = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const initStars = useCallback((W, H) => {
    starsRef.current = Array.from({ length: 150 }, () => makeStar(W, H));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let W = 0;
    let H = 0;

    // ── Resize handler ────────────────────────────────────────
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const nextW = canvas.offsetWidth;
      const nextH = canvas.offsetHeight;

      // Prevent expensive canvas re-scaling and star re-seeding on minor height adjustments
      // (e.g. mobile URL bar expanding/collapsing during scroll)
      if (W !== 0 && H !== 0 && nextW === W && Math.abs(nextH - H) < 120) {
        return;
      }

      W = nextW;
      H = nextH;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);
      // Re-seed stars on resize so they fill the new dimensions
      initStars(W, H);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // ── Draw loop ─────────────────────────────────────────────
    const draw = () => {
      // Clear every frame
      ctx.clearRect(0, 0, W, H);

      // If light mode — skip drawing entirely
      if (!isDark) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      starsRef.current.forEach((star) => {
        // Twinkle: oscillate opacity
        star.op += star.twinkleSpeed * star.twinkleDir;
        if (star.op >= star.baseOp + 0.35 || star.op <= star.baseOp - 0.12) {
          star.twinkleDir *= -1;
        }
        // Clamp opacity
        star.op = Math.max(0.05, Math.min(0.95, star.op));

        // Drift downward (skip if reduced motion)
        if (!prefersReduced.current) {
          star.y += star.driftSpeed;
          star.x += star.driftX;
          // Wrap back to top when off bottom edge
          if (star.y > H + star.r) {
            star.y = -star.r;
            star.x = Math.random() * W;
          }
          // Wrap horizontal edges
          if (star.x > W + 2) star.x = -2;
          if (star.x < -2) star.x = W + 2;
        }

        // Draw — larger stars get a soft glow halo (optimized with nested circles to avoid heavy radial gradients)
        if (star.r > 1.2) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,230,255,${star.op * 0.25})`;
          ctx.fill();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.op})`;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
    };
  }, [isDark, initStars]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        // Fade out smoothly when switching to light mode
        opacity: isDark ? 1 : 0,
        transition: "opacity 0.6s ease",
      }}
    />
  );
}
