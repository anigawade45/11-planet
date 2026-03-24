import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { UserProfile } from "@clerk/clerk-react";
import {
  User,
  Briefcase,
  Layers,
  ChevronRight,
  Mail,
  Clock,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LoaderOverlay } from "@/components/layout/PageLoader";
import "@/css/profile.css";

// ─── Custom Platform Overview ────────────────────────────────────
function PlatformOverview() {
  const { displayName, email, user } = useAuth();
  const navigate = useNavigate();

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    })
    : null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="pb-4 border-b border-border/10">
        <h1 className="text-2xl font-bold tracking-tight mb-1 text-foreground">Account Status</h1>
        <p className="text-muted-foreground text-xs">Summary of your activity on the platform.</p>
      </div>

      <div className="profile-grid-minimal">
        {/* User Card */}
        <div className="profile-minimal-card border-none! bg-muted/10!">
          <h2 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-4 flex items-center gap-2">
            <User size={14} /> Identity
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm group">
              <span className="text-muted-foreground">Main Email</span>
              <span className="font-bold text-foreground group-hover:text-afb transition-colors whitespace-nowrap overflow-hidden text-ellipsis ml-4">{email}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Joined</span>
              <span className="font-bold text-foreground">{joinedDate}</span>
            </div>
          </div>
        </div>

        {/* Activity Card */}
        <div className="profile-minimal-card border-none! bg-muted/10!">
          <h2 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Layers size={14} /> Activity Breakdown
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <div className="profile-stat-minimal border-none!">
              <span className="profile-stat-value-minimal text-afb">0</span>
              <span className="profile-stat-label-minimal">Enrolled</span>
            </div>
            <div className="profile-stat-minimal border-none!">
              <span className="profile-stat-value-minimal text-blue-500">0</span>
              <span className="profile-stat-label-minimal">Applied</span>
            </div>
            <div className="profile-stat-minimal border-none!">
              <span className="profile-stat-value-minimal text-green-500">0</span>
              <span className="profile-stat-label-minimal">Done</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Actions */}
      <div className="profile-minimal-card border-none! bg-muted/10!">
        <h2 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-4">Quick Navigation</h2>
        <div className="grid sm:grid-cols-2 gap-2">
          {[
            { label: 'Browse Internships', href: '/internships', icon: Briefcase },
            { label: 'Explore Courses', href: '/courses', icon: BookOpen },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.href)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/30 transition-all text-xs font-bold border border-border/5 text-left group"
            >
              <item.icon size={14} className="text-muted-foreground group-hover:text-afb" />
              <span>{item.label}</span>
              <ChevronRight size={12} className="ml-auto opacity-20" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Profile Page Main ────────────────────────────────────────────
export default function ProfilePage() {
  const { isLoaded, isSignedIn, user, avatarUrl, displayName, email } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  if (isLoaded && !isSignedIn) {
    navigate("/sign-in");
    return null;
  }

  if (!isLoaded) {
    return <AnimatePresence><LoaderOverlay isVisible={true} /></AnimatePresence>;
  }

  const isDark = theme === "dark";
  const clerkAppearance = {
    elements: {
      rootBox: "w-full mx-auto",
      card: "w-full bg-transparent shadow-none border-none max-w-none p-0",
      navbar: cn(
        "border-r transition-colors duration-300 min-w-[200px] py-4",
        isDark ? "bg-[#0b0b0b] border-white/5" : "bg-slate-50 border-black/5"
      ),
      navbarButton: cn(
        "font-bold rounded-lg transition-all duration-200 text-sm px-4 py-2",
        isDark ? "text-muted-foreground hover:text-white hover:bg-white/5" : "text-slate-500 hover:text-black hover:bg-black/5"
      ),
      navbarButton__active: "text-afb! bg-transparent!",
      scrollBox: isDark ? "bg-[#0b0b0b]!" : "bg-white!",
      pageScrollBox: isDark ? "bg-[#0b0b0b]!" : "bg-white!",
      headerTitle: "text-2xl font-black text-foreground",
      headerSubtitle: "text-muted-foreground text-xs",
      profileSectionTitleText: "text-base font-bold text-foreground mt-6 mb-3",
      formButtonPrimary: "bg-afb hover:bg-afb/90 text-white font-bold rounded-lg px-5 py-2 text-sm transition-all",
      formFieldLabel: "text-[11px] font-bold text-foreground/50 uppercase tracking-wider",
      formFieldInput: cn(
        "rounded-lg border bg-muted/5 transition-all duration-200 h-10 px-3 text-sm",
        isDark ? "border-white/10 focus:border-afb" : "border-black/5 focus:border-afb"
      ),
      dividerLine: isDark ? "bg-white/5" : "bg-black/5",
      identityPreviewText: "font-bold text-foreground",
      avatarImageActionsUpload: "text-afb font-bold hover:underline",
      profilePage: "gap-6 p-4 md:p-8",
    },
    variables: {
      colorPrimary: "#00E0FF",
      colorText: isDark ? "white" : "#1a1a1a",
      colorBackground: isDark ? "#0b0b0b" : "white",
      spacingUnit: "0.875rem",
    }
  };

  return (
    <div className="profile-page bg-background!">
      {/* Simple Minimal Header */}
      <section className="profile-header-minimal">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-6">
          {/* Avatar Area */}
          <div className="relative group">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden border border-border/50 bg-muted/10 relative z-10">
              <img src={avatarUrl} alt={displayName} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -inset-1 bg-afb/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity" />
          </div>

          <div className="text-center md:text-left flex-1 min-w-0">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-foreground truncate">{displayName}</h1>
            <p className="text-muted-foreground font-medium mb-4">{email}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              <span className="px-3 py-1 bg-afb/10 text-afb text-[10px] font-black uppercase tracking-wider rounded-full border border-afb/20">Verified Profile</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={() => navigate("/")} variant="outline" className="rounded-lg font-bold border-border/50 h-10 px-6">Home</Button>
          </div>
        </div>
      </section>

      {/* Main Minimal Dashboard Grid */}
      <main className="profile-container">
        <div className="profile-minimal-card p-0! overflow-hidden border border-border/40 shadow-xl bg-background!">
           <UserProfile appearance={clerkAppearance}>
              <UserProfile.Page label="Status" url="overview" labelIcon={<Layers size={14} />} >
                <PlatformOverview />
              </UserProfile.Page>
              <UserProfile.Page label="Internships" url="internships" labelIcon={<Briefcase size={14} />} >
                <div className="py-20 text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="w-16 h-16 bg-muted/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-border/5">
                    <Briefcase size={24} className="text-muted-foreground/30" />
                  </div>
                  <h2 className="text-xl font-bold mb-1 text-foreground">No Current Applications</h2>
                  <p className="text-muted-foreground text-xs mb-8">You haven't applied to any internships via 11-Planet yet.</p>
                  <Button onClick={() => navigate('/internships')} className="rounded-lg px-8 bg-afb font-bold h-10">Browse Programs</Button>
                </div>
              </UserProfile.Page>
           </UserProfile>
        </div>
      </main>
    </div>
  );
}
