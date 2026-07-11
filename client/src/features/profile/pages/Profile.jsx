import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { UserProfile } from "@clerk/clerk-react";
import useSEO from "@/hooks/useSEO";
import {
  User,
  Briefcase,
  Layers,
  ChevronRight,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LoaderOverlay } from "@/components/layout/PageLoader";
import { CourseService } from "@/features/courses/services/courseService";
import { InternshipService } from "@/features/internships/services/internshipService";


// ─── Custom Platform Overview ────────────────────────────────────
function PlatformOverview({ enrollments, applications }) {
  const { email, user, deleteProfile } = useAuth();
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    })
    : null;

  const enrolledCount = enrollments?.filter(e => e.status === 'Approved').length || 0;
  const appliedCount = enrollments?.filter(e => e.status === 'Pending').length || 0;
  const appliedInternshipsCount = applications?.length || 0;

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Are you absolutely sure you want to delete your profile and wipe all personal data? This will permanently delete your account, course enrollments, internship applications, and other inquiries. This action cannot be undone."
    );
    if (!confirmDelete) return;

    try {
      setIsDeleting(true);
      const res = await deleteProfile();
      if (res.success) {
        alert("Your profile and personal data have been completely deleted.");
        navigate("/");
      } else {
        alert("Failed to delete profile: " + res.error);
      }
    } catch (err) {
      alert("An unexpected error occurred during profile deletion.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {isDeleting && <LoaderOverlay />}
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
              <span className="profile-stat-value-minimal text-afb">{enrolledCount}</span>
              <span className="profile-stat-label-minimal">Enrolled</span>
            </div>
            <div className="profile-stat-minimal border-none!">
              <span className="profile-stat-value-minimal text-blue-500">{appliedCount}</span>
              <span className="profile-stat-label-minimal">Pending</span>
            </div>
            <div className="profile-stat-minimal border-none!">
              <span className="profile-stat-value-minimal text-green-500">{appliedInternshipsCount}</span>
              <span className="profile-stat-label-minimal">Applied</span>
            </div>
          </div>
        </div>
      </div>


      {/* Recommended Actions */}
      <div className="profile-grid-minimal">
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

        {/* GDPR Privacy Card */}
        <div className="profile-minimal-card border border-destructive/20! bg-destructive/5! p-6 rounded-xl">
          <h2 className="text-sm font-bold text-destructive uppercase tracking-widest mb-2">Privacy & Personal Data</h2>
          <p className="text-muted-foreground text-[10px] leading-relaxed mb-4">
            Under GDPR and privacy regulations, you can wipe your profile and delete all associated registrations (course enrollments, internship applications, and inquiries) permanently from our database.
          </p>
          <Button 
            id="delete-account-button"
            onClick={handleDeleteAccount}
            variant="destructive"
            className="rounded-lg text-xs font-bold px-4 h-9 bg-destructive hover:bg-destructive/90 text-white"
          >
            Delete My Profile & Data
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Course Enrollments List ──────────────────────────────────────
function MyCoursesList({ enrollments, loading }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="py-20 text-center">
        <span className="text-muted-foreground text-sm font-semibold animate-pulse">Loading your courses...</span>
      </div>
    );
  }

  if (!enrollments || enrollments.length === 0) {
    return (
      <div className="py-20 text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div className="w-16 h-16 bg-muted/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-border/5">
          <BookOpen size={24} className="text-muted-foreground/30" />
        </div>
        <h2 className="text-xl font-bold mb-1 text-foreground">No Course Enrollments</h2>
        <p className="text-muted-foreground text-xs mb-8">You haven't requested to enroll in any courses yet.</p>
        <Button onClick={() => navigate('/courses')} className="rounded-lg px-8 bg-afb font-bold h-10 text-white hover:bg-afb/90">Browse Courses</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="pb-4 border-b border-border/10">
        <h1 className="text-2xl font-bold tracking-tight mb-1 text-foreground">My Courses</h1>
        <p className="text-muted-foreground text-xs font-semibold">Track your course enrollments and status updates here.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {enrollments.map((enrollment) => {
          const course = enrollment.courseId;
          if (!course) return null;

          const isApproved = enrollment.status === 'Approved';
          const isPending = enrollment.status === 'Pending';

          return (
            <div
              key={enrollment._id}
              className="bg-muted/5 border border-border/50 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:border-[#6c96a2]/30 transition-all duration-300 relative group"
            >
              <div className="flex gap-4 items-start mb-4">
                <img
                  src={course.posterUrl || "https://via.placeholder.com/150"}
                  alt={course.title}
                  className="w-20 h-20 rounded-xl object-cover border border-border/45 shrink-0 bg-muted/20"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-foreground leading-snug line-clamp-2 mb-1 group-hover:text-afb transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-wider mb-2">
                    {course.domain} • {course.duration || 'Flexible'}
                  </p>
                  <div className="flex gap-2 items-center">
                    {isApproved ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        Approved
                      </span>
                    ) : isPending ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20 animate-pulse">
                        Pending
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-500 border border-rose-500/20">
                        Rejected
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {enrollment.adminMessage && (
                <div className="mt-2 p-3 bg-primary/5 rounded-xl border border-primary/10 text-xs text-muted-foreground font-semibold animate-in fade-in slide-in-from-top-1 duration-300">
                  <p className="font-black text-[10px] text-primary uppercase tracking-wider mb-1">Message from Admin Team:</p>
                  {enrollment.adminMessage}
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-border/40 flex justify-between items-center">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  Requested {new Date(enrollment.createdAt).toLocaleDateString()}
                </span>
                <Button
                  onClick={() => navigate(`/courses/${course._id}`)}
                  variant="ghost"
                  className="h-8 text-xs font-black uppercase text-afb hover:text-afb hover:bg-afb/5 gap-1 p-0"
                >
                  View Course →
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Internship Applications List ──────────────────────────────────
function MyInternshipsList({ applications, loading }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="py-20 text-center">
        <span className="text-muted-foreground text-sm font-semibold animate-pulse">Loading your applications...</span>
      </div>
    );
  }

  if (!applications || applications.length === 0) {
    return (
      <div className="py-20 text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div className="w-16 h-16 bg-muted/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-border/5">
          <Briefcase size={24} className="text-muted-foreground/30" />
        </div>
        <h2 className="text-xl font-bold mb-1 text-foreground">No Current Applications</h2>
        <p className="text-muted-foreground text-xs mb-8">You haven't applied to any internships via 11-Planet yet.</p>
        <Button onClick={() => navigate('/internships')} className="rounded-lg px-8 bg-afb font-bold h-10 text-white hover:bg-afb/90">Browse Programs</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="pb-4 border-b border-border/10">
        <h1 className="text-2xl font-bold tracking-tight mb-1 text-foreground">My Applications</h1>
        <p className="text-muted-foreground text-xs font-semibold">Track your internship applications and feedback here.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {applications.map((app) => {
          const internship = app.internshipId;
          if (!internship) return null;

          const isApproved = app.status === 'Approved';
          const isPending = app.status === 'Pending';

          return (
            <div
              key={app._id}
              className="bg-muted/5 border border-border/50 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:border-[#6c96a2]/30 transition-all duration-300 relative group"
            >
              <div className="flex gap-4 items-start mb-4">
                <img
                  src={internship.posterUrl || "https://via.placeholder.com/150"}
                  alt={internship.role}
                  className="w-20 h-20 rounded-xl object-cover border border-border/45 shrink-0 bg-muted/20"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-foreground leading-snug line-clamp-2 mb-1 group-hover:text-afb transition-colors">
                    {internship.role}
                  </h3>
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-wider mb-2">
                    {internship.domain} • {internship.duration || 'Flexible'}
                  </p>
                  <div className="flex gap-2 items-center">
                    {isApproved ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        Approved
                      </span>
                    ) : isPending ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20 animate-pulse">
                        Pending
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-500 border border-rose-500/20">
                        Rejected
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {app.adminNotes && (
                <div className="mt-2 p-3 bg-primary/5 rounded-xl border border-primary/10 text-xs text-muted-foreground font-semibold animate-in fade-in slide-in-from-top-1 duration-300">
                  <p className="font-black text-[10px] text-primary uppercase tracking-wider mb-1">Message from Admin Team:</p>
                  {app.adminNotes}
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-border/40 flex justify-between items-center">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  Applied {new Date(app.createdAt).toLocaleDateString()}
                </span>
                <Button
                  onClick={() => navigate(`/internships/${internship._id}`)}
                  variant="ghost"
                  className="h-8 text-xs font-black uppercase text-afb hover:text-afb hover:bg-afb/5 gap-1 p-0"
                >
                  View Details →
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Profile Page Main ────────────────────────────────────────────
export default function ProfilePage() {
  const { isLoaded, isSignedIn, avatarUrl, displayName, email } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [enrollments, setEnrollments] = useState([]);
  const [loadingEnrollments, setLoadingEnrollments] = useState(true);
  const [applications, setApplications] = useState([]);
  const [loadingApplications, setLoadingApplications] = useState(true);

  useSEO(
    'My Profile',
    'Manage your 11-Planet student profile, view your active mechatronics and software course enrollments, track internship applications, and view feedback from mentors.'
  );

  useEffect(() => {
    const fetchMyEnrollments = async () => {
      if (isSignedIn) {
        try {
          const res = await CourseService.getMyEnrollments();
          setEnrollments(res.data || []);
        } catch (error) {
          console.error("Failed to load user enrollments in Profile", error);
        } finally {
          setLoadingEnrollments(false);
        }
      }
    };

    const fetchMyApplications = async () => {
      if (isSignedIn) {
        try {
          const res = await InternshipService.getMyApplications();
          setApplications(res.data || []);
        } catch (error) {
          console.error("Failed to load user applications in Profile", error);
        } finally {
          setLoadingApplications(false);
        }
      }
    };

    fetchMyEnrollments();
    fetchMyApplications();
  }, [isSignedIn]);

  if (isLoaded && !isSignedIn) {
    navigate("/sign-in?redirect=/profile");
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
    <motion.main
      className="profile-page bg-background!"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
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
            <Button id="profile-home-button" onClick={() => navigate("/")} variant="outline" className="rounded-lg font-bold border-border/50 h-10 px-6">Home</Button>
          </div>
        </div>
      </section>

      {/* Main Minimal Dashboard Grid */}
      <div className="profile-container">
        <div className="profile-minimal-card p-0! overflow-hidden border border-border/40 shadow-xl bg-background!">
           <UserProfile appearance={clerkAppearance}>
              <UserProfile.Page label="Status" url="overview" labelIcon={<Layers size={14} />} >
                <PlatformOverview enrollments={enrollments} applications={applications} />
              </UserProfile.Page>
              <UserProfile.Page label="Courses" url="courses" labelIcon={<BookOpen size={14} />} >
                <MyCoursesList enrollments={enrollments} loading={loadingEnrollments} />
              </UserProfile.Page>
              <UserProfile.Page label="Internships" url="internships" labelIcon={<Briefcase size={14} />} >
                <MyInternshipsList applications={applications} loading={loadingApplications} />
              </UserProfile.Page>
           </UserProfile>
        </div>
      </div>
    </motion.main>
  );
}
