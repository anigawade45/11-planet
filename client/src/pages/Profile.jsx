import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import {
  User,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Edit3,
  Check,
  X,
  LogOut,
  Camera,
  Shield,
  BookOpen,
  Layers,
  ChevronRight,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LoaderOverlay } from "@/components/layout/PageLoader";

// ─── tiny helpers ──────────────────────────────────────────────────
const inputCls =
  "w-full bg-muted/20 border border-border/40 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium";

function FieldRow({ icon: Icon, label, value, placeholder = "Not set yet" }) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-border/20 last:border-0">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{
          background: "rgba(108,150,162,0.12)",
          border: "1px solid rgba(108,150,162,0.2)",
        }}
      >
        <Icon size={16} style={{ color: "var(--afb)" }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-0.5">
          {label}
        </p>
        <p
          className={cn(
            "text-sm font-semibold truncate",
            value ? "text-foreground" : "text-muted-foreground/50 italic",
          )}
        >
          {value || placeholder}
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, accent, coming }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="flex flex-col gap-2 p-5 rounded-2xl border relative overflow-hidden"
      style={{
        background: "rgba(3,49,76,0.4)",
        borderColor: `${accent}30`,
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Glow spot */}
      <div
        className="absolute top-0 right-0 w-20 h-20 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${accent}20 0%, transparent 70%)`,
        }}
      />

      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center"
        style={{ background: `${accent}18`, border: `1px solid ${accent}30` }}
      >
        <Icon size={17} style={{ color: accent }} />
      </div>

      {coming ? (
        <div>
          <p className="text-2xl font-black text-foreground">—</p>
          <p className="text-xs text-muted-foreground font-medium mt-0.5">
            {label}
          </p>
          <span
            className="text-[10px] px-2 py-0.5 rounded-full font-bold"
            style={{ background: `${accent}15`, color: accent }}
          >
            After backend
          </span>
        </div>
      ) : (
        <div>
          <p className="text-2xl font-black text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground font-medium mt-0.5">
            {label}
          </p>
        </div>
      )}
    </motion.div>
  );
}

// ─── Avatar with upload hint ───────────────────────────────────────
function Avatar({ avatarUrl, initials, size = 96 }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      className="relative cursor-pointer flex-shrink-0"
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      {/* Ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: "linear-gradient(135deg, var(--afb), var(--bs))",
          padding: 3,
          borderRadius: "50%",
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-background">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--dsb-2), var(--dsb-1))",
              }}
            >
              <span
                className="font-black text-white"
                style={{ fontSize: size * 0.32 }}
              >
                {initials}
              </span>
            </div>
          )}
        </div>
      </div>
      {/* Camera overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(3,31,48,0.65)",
              backdropFilter: "blur(4px)",
            }}
          >
            <div className="flex flex-col items-center gap-1">
              <Camera size={18} color="white" />
              <span
                style={{
                  fontSize: 9,
                  color: "white",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  textAlign: "center",
                  lineHeight: 1.2,
                }}
              >
                Managed
                <br />
                by Clerk
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Online dot */}
      <div
        className="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-background"
        style={{ background: "#22c55e" }}
      />
    </motion.div>
  );
}

// ─── Edit form ─────────────────────────────────────────────────────
function EditForm({ displayName, email, onCancel }) {
  // No backend yet — just shows the form with a "coming soon" note
  const [name, setName] = useState(displayName);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="space-y-4"
    >
      {/* Backend coming soon notice */}
      <div
        className="flex items-start gap-3 p-4 rounded-xl border"
        style={{
          background: "rgba(108,150,162,0.08)",
          borderColor: "rgba(108,150,162,0.25)",
        }}
      >
        <Clock
          size={16}
          style={{ color: "var(--afb)", flexShrink: 0, marginTop: 2 }}
        />
        <div>
          <p className="text-xs font-bold text-foreground mb-0.5">
            Backend not connected yet
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Name and avatar are managed by Clerk. Extended fields (contact,
            profession) will be editable here once Raj's backend is live.
          </p>
        </div>
      </div>

      {/* Name — Clerk managed */}
      <div className="relative group">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled
          placeholder="Display name"
          className={cn(inputCls, "opacity-50 cursor-not-allowed")}
        />
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: "rgba(108,150,162,0.12)", color: "var(--afb)" }}
        >
          Clerk
        </span>
      </div>

      {/* Email — read only */}
      <div className="relative group">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="email"
          value={email}
          disabled
          className={cn(inputCls, "opacity-50 cursor-not-allowed")}
        />
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: "rgba(108,150,162,0.12)", color: "var(--afb)" }}
        >
          Read only
        </span>
      </div>

      {/* Future fields preview */}
      {[
        { icon: Phone, label: "Contact Number", ph: "Coming — needs backend" },
        { icon: Briefcase, label: "Profession", ph: "Coming — needs backend" },
        {
          icon: GraduationCap,
          label: "Degree / Stream",
          ph: "Coming — needs backend",
        },
      ].map(({ icon: Icon, label, ph }) => (
        <div key={label} className="relative group">
          <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40" />
          <input
            type="text"
            placeholder={ph}
            disabled
            className={cn(inputCls, "opacity-30 cursor-not-allowed")}
          />
        </div>
      ))}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          onClick={onCancel}
          className="flex-1 py-3 rounded-xl border border-border/40 font-bold text-sm text-muted-foreground hover:bg-muted/20 transition-all flex items-center justify-center gap-2"
        >
          <X size={15} /> Cancel
        </button>
        <button
          disabled
          className="flex-1 py-3 rounded-xl font-bold text-sm text-white/40 flex items-center justify-center gap-2 cursor-not-allowed"
          style={{ background: "rgba(108,150,162,0.15)" }}
        >
          <Check size={15} /> Save (Soon)
        </button>
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PROFILE PAGE
// ══════════════════════════════════════════════════════════════════
export default function ProfilePage() {
  const {
    user,
    isSignedIn,
    isLoaded,
    displayName,
    email,
    avatarUrl,
    initials,
    signOut,
  } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // ── Redirect if not signed in ─────────────────────────────────
  if (isLoaded && !isSignedIn) {
    navigate("/sign-in");
    return null;
  }

  // ── Loading skeleton ──────────────────────────────────────────
  if (!isLoaded) {
    return (
      <AnimatePresence>
        <LoaderOverlay isVisible={true} />
      </AnimatePresence>
    );
  }

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    navigate("/");
  };

  // ── Clerk metadata ────────────────────────────────────────────
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : null;

  const username = user?.username || null;
  const clerkUserId = user?.id || null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4 relative overflow-hidden">
      {/* Ambient glows — same as AuthLayout */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-bs/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* ── Page heading ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <h1 className="text-3xl font-black tracking-tighter text-foreground">
            My Profile
          </h1>
          <p className="text-muted-foreground text-sm font-medium mt-1">
            Manage your 11-Planet identity
          </p>
        </motion.div>

        {/* ── Profile card ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className={cn(
            "rounded-[2rem] border overflow-hidden mb-6 transition-all duration-500",
            theme === "dark"
              ? "border-white/10 bg-black/40 backdrop-blur-2xl"
              : "border-black/5 bg-white/80 backdrop-blur-2xl",
          )}
          style={{ boxShadow: "0 40px 80px -15px rgba(0,0,0,0.3)" }}
        >
          {/* Top gradient bar */}
          <div
            className="h-1.5 w-full"
            style={{
              background:
                "linear-gradient(90deg, var(--afb), var(--bs), var(--neon-cyan))",
            }}
          />

          <div className="p-8">
            {/* ── Avatar + name row ─────────────────── */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
              <Avatar avatarUrl={avatarUrl} initials={initials} size={96} />
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-2xl font-black tracking-tighter text-foreground mb-1">
                  {displayName}
                </h2>
                <p className="text-sm text-muted-foreground font-medium mb-3">
                  {email}
                </p>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {username && (
                    <span
                      className="text-xs px-3 py-1 rounded-full font-bold"
                      style={{
                        background: "rgba(108,150,162,0.12)",
                        border: "1px solid rgba(108,150,162,0.2)",
                        color: "var(--afb)",
                      }}
                    >
                      @{username}
                    </span>
                  )}
                  {joinedDate && (
                    <span
                      className="text-xs px-3 py-1 rounded-full font-medium text-muted-foreground"
                      style={{
                        background: "rgba(108,150,162,0.06)",
                        border: "1px solid rgba(108,150,162,0.12)",
                      }}
                    >
                      Joined {joinedDate}
                    </span>
                  )}
                  <span
                    className="text-xs px-3 py-1 rounded-full font-bold"
                    style={{
                      background: "rgba(34,197,94,0.1)",
                      border: "1px solid rgba(34,197,94,0.25)",
                      color: "#22c55e",
                    }}
                  >
                    Active
                  </span>
                </div>
              </div>

              {/* Edit button */}
              {!editMode && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setEditMode(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all flex-shrink-0"
                  style={{
                    background: "rgba(108,150,162,0.12)",
                    border: "1px solid rgba(108,150,162,0.25)",
                    color: "var(--afb)",
                  }}
                >
                  <Edit3 size={14} /> Edit
                </motion.button>
              )}
            </div>

            {/* ── Content: view or edit ─────────────── */}
            <AnimatePresence mode="wait">
              {editMode ? (
                <EditForm
                  key="edit"
                  displayName={displayName}
                  email={email}
                  onCancel={() => setEditMode(false)}
                />
              ) : (
                <motion.div
                  key="view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {/* Section label */}
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    Account Details
                  </p>

                  {/* Fields from Clerk */}
                  <FieldRow icon={Mail} label="Email" value={email} />
                  <FieldRow icon={User} label="Username" value={username} />
                  <FieldRow
                    icon={Shield}
                    label="User ID"
                    value={
                      clerkUserId ? clerkUserId.slice(0, 16) + "..." : null
                    }
                  />

                  {/* Profile fields — from backend later */}
                  <div className="mt-6 mb-3 pt-4 border-t border-border/20">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        Extended Profile
                      </p>
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full font-bold"
                        style={{
                          background: "rgba(251,146,60,0.1)",
                          border: "1px solid rgba(251,146,60,0.25)",
                          color: "#fb923c",
                        }}
                      >
                        Needs backend
                      </span>
                    </div>
                  </div>
                  <FieldRow
                    icon={Phone}
                    label="Contact Number"
                    value={null}
                    placeholder="Will load from server"
                  />
                  <FieldRow
                    icon={Briefcase}
                    label="Profession"
                    value={null}
                    placeholder="Will load from server"
                  />
                  <FieldRow
                    icon={GraduationCap}
                    label="Degree / Stream"
                    value={null}
                    placeholder="Will load from server"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ── Stats row ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
        >
          <StatCard
            icon={Layers}
            label="Applied"
            value="0"
            accent="#00E0FF"
            coming
          />
          <StatCard
            icon={BookOpen}
            label="Enrolled"
            value="0"
            accent="#a78bfa"
            coming
          />
          <StatCard
            icon={Check}
            label="Completed"
            value="0"
            accent="#34d399"
            coming
          />
        </motion.div>

        {/* ── Quick links ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          className={cn(
            "rounded-2xl border overflow-hidden mb-6",
            theme === "dark"
              ? "border-white/10 bg-black/30"
              : "border-black/5 bg-white/70",
          )}
        >
          {[
            {
              icon: Briefcase,
              label: "Browse Internships",
              sub: "Find your next opportunity",
              href: "/internships",
              accent: "#00E0FF",
            },
            {
              icon: BookOpen,
              label: "Explore Courses",
              sub: "Continue learning",
              href: "/courses",
              accent: "#a78bfa",
            },
            {
              icon: GraduationCap,
              label: "Research Dashboard",
              sub: "Submit your papers",
              href: "/research",
              accent: "#34d399",
            },
          ].map(({ icon: Icon, label, sub, href, accent }, i, arr) => (
            <motion.button
              key={label}
              onClick={() => navigate(href)}
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className={cn(
                "w-full flex items-center gap-4 px-6 py-4 text-left transition-all",
                "hover:bg-muted/20",
                i < arr.length - 1 && "border-b border-border/15",
              )}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${accent}12`,
                  border: `1px solid ${accent}25`,
                }}
              >
                <Icon size={16} style={{ color: accent }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
              <ChevronRight
                size={16}
                className="text-muted-foreground flex-shrink-0"
              />
            </motion.button>
          ))}
        </motion.div>

        {/* ── Sign out ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button
            onClick={handleSignOut}
            disabled={signingOut}
            variant="outline"
            className="w-full py-6 rounded-2xl font-bold text-sm border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/40 transition-all flex items-center justify-center gap-3"
          >
            {signingOut ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 rounded-full border-2 border-red-400/40 border-t-red-400"
              />
            ) : (
              <LogOut size={16} />
            )}
            {signingOut ? "Signing out..." : "Sign Out"}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
