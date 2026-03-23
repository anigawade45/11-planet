// ─────────────────────────────────────────────────────────────────
//  OrbitInternships
//  Wraps the existing OrbitImages component and feeds it
//  internship mini-cards instead of planet images.
//
//  OrbitImages splits images[] like this:
//    first 5 items  → inner orbit
//    remaining      → outer orbit
//
//  So we order our array:
//    [0-4]  = online internships   → inner orbit (faster, smaller)
//    [5+]   = offline/hybrid       → outer orbit (slower, larger)
//
//  Used in: Home.jsx (between Hero and Counter)
// ─────────────────────────────────────────────────────────────────
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import OrbitImages from '@/components/OrbitImages'
import { internships } from '@/data/internships'
import { MapPin, Clock, ExternalLink } from 'lucide-react'

// ─── Badge colours per type ───────────────────────────────────────
const TYPE_STYLE = {
    online: { bg: 'rgba(0,224,255,0.12)', border: 'rgba(0,224,255,0.3)', color: '#00E0FF', label: 'Online' },
    offline: { bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.3)', color: '#a78bfa', label: 'Offline' },
    hybrid: { bg: 'rgba(52,211,153,0.12)', border: 'rgba(52,211,153,0.3)', color: '#34d399', label: 'Hybrid' },
}

// ─── Individual orbiting mini-card ───────────────────────────────
function InternshipOrbitCard({ internship, onHoverChange }) {
    const [hovered, setHovered] = useState(false)
    const navigate = useNavigate()
    const typeStyle = TYPE_STYLE[internship.type] || TYPE_STYLE.online

    const handleMouseEnter = useCallback(() => {
        setHovered(true)
        onHoverChange(true)        // tells parent to pause orbit
    }, [onHoverChange])

    const handleMouseLeave = useCallback(() => {
        setHovered(false)
        onHoverChange(false)       // tells parent to resume orbit
    }, [onHoverChange])

    return (
        <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ width: 72, height: 72 }}
        >
            {/* ── Main circular card ──────────────────────────── */}
            <motion.div
                animate={{
                    scale: hovered ? 1.15 : 1,
                    boxShadow: hovered
                        ? `0 0 24px ${internship.accentColor}60, 0 0 8px ${internship.accentColor}30`
                        : `0 0 12px ${internship.accentColor}20`,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                style={{
                    width: '100%', height: '100%',
                    borderRadius: '50%',
                    background: 'rgba(3,31,48,0.85)',
                    backdropFilter: 'blur(12px)',
                    border: `1.5px solid ${internship.accentColor}40`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    cursor: 'pointer',
                    overflow: 'hidden',
                    position: 'relative',
                }}
                onClick={() => navigate(`/internships/${internship.id}`)}
            >
                {/* Glow ring inside card */}
                <div style={{
                    position: 'absolute', inset: 0, borderRadius: '50%',
                    background: `radial-gradient(circle at 40% 35%, ${internship.accentColor}18 0%, transparent 65%)`,
                    pointerEvents: 'none',
                }} />

                {/* Icon */}
                <span style={{ fontSize: 22, lineHeight: 1, position: 'relative', zIndex: 1 }}>
                    {internship.icon}
                </span>

                {/* Type badge */}
                <span style={{
                    fontSize: 8, fontWeight: 800, letterSpacing: '0.04em',
                    padding: '1px 6px', borderRadius: 20,
                    background: typeStyle.bg,
                    border: `1px solid ${typeStyle.border}`,
                    color: typeStyle.color,
                    position: 'relative', zIndex: 1,
                    fontFamily: '"Bricolage Grotesque", sans-serif',
                    textTransform: 'uppercase',
                }}>
                    {typeStyle.label}
                </span>
            </motion.div>

            {/* ── Hover popover ────────────────────────────────── */}
            <AnimatePresence>
                {hovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.92 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        style={{
                            position: 'absolute',
                            bottom: 'calc(100% + 10px)',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            zIndex: 9999,
                            width: 200,
                            borderRadius: 14,
                            padding: '12px 14px',
                            background: 'rgba(3,31,48,0.96)',
                            backdropFilter: 'blur(20px)',
                            border: `1px solid ${internship.accentColor}35`,
                            boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${internship.accentColor}15`,
                            pointerEvents: 'none',
                        }}
                    >
                        {/* Arrow */}
                        <div style={{
                            position: 'absolute', bottom: -5, left: '50%',
                            transform: 'translateX(-50%) rotate(45deg)',
                            width: 8, height: 8,
                            background: 'rgba(3,31,48,0.96)',
                            border: `1px solid ${internship.accentColor}35`,
                            borderTop: 'none', borderLeft: 'none',
                        }} />

                        {/* Top row: icon + role */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <div style={{
                                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                                background: `${internship.accentColor}15`,
                                border: `1px solid ${internship.accentColor}30`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 16,
                            }}>
                                {internship.icon}
                            </div>
                            <div style={{ minWidth: 0 }}>
                                <p style={{
                                    fontSize: 11, fontWeight: 700, color: '#ffffff',
                                    lineHeight: 1.3, margin: 0,
                                    fontFamily: '"Bricolage Grotesque", sans-serif',
                                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                }}>
                                    {internship.role}
                                </p>
                                <p style={{
                                    fontSize: 10, color: 'rgba(142,156,171,0.8)',
                                    margin: 0, marginTop: 1,
                                    fontFamily: '"Bricolage Grotesque", sans-serif',
                                }}>
                                    {internship.company}
                                </p>
                            </div>
                        </div>

                        {/* Meta chips */}
                        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 8 }}>
                            {[
                                { icon: '⏱', text: internship.duration },
                                { icon: '💰', text: internship.stipend },
                            ].map(chip => (
                                <span key={chip.text} style={{
                                    fontSize: 9, fontWeight: 600,
                                    padding: '2px 7px', borderRadius: 20,
                                    background: 'rgba(57,104,122,0.2)',
                                    border: '1px solid rgba(57,104,122,0.3)',
                                    color: 'rgba(142,156,171,0.9)',
                                    display: 'flex', alignItems: 'center', gap: 3,
                                    fontFamily: '"Bricolage Grotesque", sans-serif',
                                }}>
                                    <span style={{ fontSize: 8 }}>{chip.icon}</span>
                                    {chip.text}
                                </span>
                            ))}
                        </div>

                        {/* Apply hint */}
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 5,
                            paddingTop: 8, borderTop: '1px solid rgba(57,104,122,0.2)',
                        }}>
                            <ExternalLink size={9} style={{ color: internship.accentColor }} />
                            <span style={{
                                fontSize: 9, fontWeight: 700, color: internship.accentColor,
                                letterSpacing: '0.05em', textTransform: 'uppercase',
                                fontFamily: '"Bricolage Grotesque", sans-serif',
                            }}>
                                Click to view & apply
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

// ─── Main export ──────────────────────────────────────────────────
export default function OrbitInternships() {
    const [paused, setPaused] = useState(false)
    const [isReady, setIsReady] = useState(false)
    const [hoveredId, setHoveredId] = useState(null)

    // Delay orbit start by 800ms so page loads first
    useState(() => {
        const t = setTimeout(() => setIsReady(true), 800)
        return () => clearTimeout(t)
    })

    const handleHoverChange = useCallback((active) => {
        setPaused(active)
    }, [])

    // ── Sort: online first (inner orbit), then offline/hybrid (outer) ──
    // OrbitImages puts first 5 items on inner orbit, rest on outer
    const online = internships.filter(i => i.type === 'online').slice(0, 5)
    const offlineHybrid = internships.filter(i => i.type !== 'online').slice(0, 6)
    const ordered = [...online, ...offlineHybrid]

    // Build card elements
    const cards = ordered.map(internship => (
        <InternshipOrbitCard
            key={internship.id}
            internship={internship}
            onHoverChange={handleHoverChange}
        />
    ))

    return (
        <section className="relative py-20 overflow-hidden bg-background">
            {/* Section ambient glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(57,104,122,0.12) 0%, transparent 70%)' }} />

            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-12">
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-xs font-black uppercase tracking-widest mb-3"
                        style={{ color: 'var(--afb)' }}
                    >
                        Live Opportunities
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.08 }}
                        className="text-4xl md:text-5xl font-black tracking-tighter text-foreground"
                    >
                        Explore Internships
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.16 }}
                        className="text-muted-foreground text-base font-medium mt-3 max-w-lg mx-auto"
                    >
                        Hover any planet to preview — click to apply
                    </motion.p>
                </div>

                {/* Orbit system */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto"
                    style={{ maxWidth: 600 }}
                >
                    <OrbitImages
                        images={cards}
                        responsive
                        baseWidth={600}
                        radiusX={230}
                        radiusY={230}
                        radiusXInner={130}
                        radiusYInner={130}
                        duration={55}
                        innerDuration={38}
                        itemSize={72}
                        innerItemSize={72}
                        direction="normal"
                        innerDirection="reverse"
                        showPath={true}
                        pathClassName="text-black dark:text-white"
                        pathWidth={1}
                        paused={!isReady || paused}
                        centerContent={
                            <motion.div
                                className="relative z-50 w-20 h-20 rounded-full flex items-center justify-center"
                                style={{
                                    background: 'linear-gradient(135deg, var(--dsb-1), #000)',
                                    border: '1.5px solid rgba(108,150,162,0.3)',
                                    boxShadow: '0 0 40px rgba(57,104,122,0.25)',
                                }}
                                animate={{ scale: [1, 1.06, 1] }}
                                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                            >
                                <span className="text-2xl font-black tracking-widest bg-clip-text text-transparent"
                                    style={{ backgroundImage: 'linear-gradient(135deg, #ffffff, var(--afb))' }}>
                                    11P
                                </span>
                                <div className="absolute inset-0 rounded-full animate-pulse"
                                    style={{ background: 'rgba(108,150,162,0.06)' }} />
                            </motion.div>
                        }
                    />
                </motion.div>

                {/* View all button */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex justify-center mt-10"
                >
                    <motion.a
                        href="/internships"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest transition-all"
                        style={{
                            background: 'rgba(57,104,122,0.15)',
                            border: '1px solid rgba(57,104,122,0.3)',
                            color: 'var(--afb)',
                            fontFamily: '"Bricolage Grotesque", sans-serif',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(57,104,122,0.25)'
                            e.currentTarget.style.borderColor = 'rgba(57,104,122,0.5)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'rgba(57,104,122,0.15)'
                            e.currentTarget.style.borderColor = 'rgba(57,104,122,0.3)'
                        }}
                    >
                        View All Internships
                        <span style={{ fontSize: 16 }}>→</span>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    )
}