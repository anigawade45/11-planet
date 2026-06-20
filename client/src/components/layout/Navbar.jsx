import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "../ui/ThemeToggle";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import {
  Menu,
  X,
  Zap,
  Rocket,
  GraduationCap,
  Microscope,
  Cpu,
  Briefcase,
  Monitor,
  HardDrive,
  BarChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { cn } from "@/lib/utils";
import { useTheme } from "../../context/ThemeContext";
import { StaggeredMenu } from "../StaggeredMenu";

const Navbar = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("#home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const menuRef = useRef(null);

  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const timeoutRef = useRef(null);

  const studentProjectLink = (subcategory) =>
    `/student-projects?subcategory=${encodeURIComponent(subcategory)}`;

  const navLinks = [
    {
      title: "For Student",
      href: "#student",
      label: "FOR STUDENT",
      subItems: [
        {
          label: "Student Projects",
          href: "/student-projects",
          icon: GraduationCap,
          subItems: [
            {
              label: "School Projects",
              href: "/student-projects",
              subItems: [
                { label: "Physics Projects", href: studentProjectLink("Physics Projects") },
                { label: "Chemistry Projects", href: studentProjectLink("Chemistry Projects") },
                { label: "Biology / Life Science", href: studentProjectLink("Biology / Life Science") },
                { label: "Environmental Science", href: studentProjectLink("Environmental Science") },
                { label: "Mathematics Models", href: studentProjectLink("Mathematics Models") },
                { label: "Robotics & Automation", href: studentProjectLink("Robotics & Automation") },
                { label: "Electronics & IoT", href: studentProjectLink("Electronics & IoT") },
                { label: "Renewable Energy", href: studentProjectLink("Renewable Energy") },
                { label: "Computer Science & Coding", href: studentProjectLink("Computer Science & Coding") },
                { label: "DIY Working Models", href: studentProjectLink("DIY Working Models") },
              ],
            },
            {
              label: "Diploma Projects",
              href: "/student-projects",
              subItems: [
                { label: "Computer Engineering", href: studentProjectLink("Computer Engineering") },
                { label: "IT", href: studentProjectLink("IT") },
                { label: "Electrical", href: studentProjectLink("Electrical") },
                { label: "Mechanical", href: studentProjectLink("Mechanical") },
                { label: "Civil", href: studentProjectLink("Civil") },
                { label: "Electronics", href: studentProjectLink("Electronics") },
                { label: "AI & Data Science", href: studentProjectLink("AI & Data Science") },
                { label: "IoT", href: studentProjectLink("IoT") },
                { label: "Final Year Projects", href: studentProjectLink("Final Year Projects") },
              ],
            },
            {
              label: "UG Degree Projects",
              href: "/student-projects",
              subItems: [
                { label: "BE / BTech Projects", href: studentProjectLink("BE / BTech Projects") },
                { label: "BCA Projects", href: studentProjectLink("BCA Projects") },
                { label: "BBA Projects", href: studentProjectLink("BBA Projects") },
              ],
            },
            {
              label: "PG Degree Projects",
              href: "/student-projects",
              subItems: [
                { label: "ME / MTech Projects", href: studentProjectLink("ME / MTech Projects") },
                { label: "MBA Projects", href: studentProjectLink("MBA Projects") },
                { label: "MCA Projects", href: studentProjectLink("MCA Projects") },
              ],
            },
          ],
        },
        { label: "Research", href: "/research", icon: Microscope },
        { label: "Custom Projects", href: "/custom-projects", icon: Briefcase },
      ],
    },
    {
      title: "Services",
      href: "/services",
      label: "SERVICES",
      subItems: [
        {
          label: "Software Services",
          href: "/services/software",
          icon: Monitor,
          subItems: [
            { label: "Web Development", href: "/services/software/web-development" },
            { label: "App Development", href: "/services/software/app-development" },
            { label: "UI/UX Design", href: "/services/software/ui-ux-design" },
            { label: "Deep Learning", href: "/services/software/deep-learning" },
            { label: "AI Application", href: "/services/software/ai-application" },
            { label: "AR/VR", href: "/services/software/ar-vr" },
            { label: "ML Models", href: "/services/software/ml-models" },
          ],
        },
        {
          label: "Hardware Services",
          href: "/services/hardware",
          icon: HardDrive,
          subItems: [
            { label: "Arduino Projects", href: "/services/hardware/arduino-projects" },
            { label: "Robotics Projects", href: "/services/hardware/robotics-projects" },
            { label: "IoT Projects", href: "/services/hardware/iot-projects" },
            { label: "Raspberry Pi Projects", href: "/services/hardware/raspberry-pi-projects" },
            { label: "PCB Design", href: "/services/hardware/pcb-design" },
            { label: "Automation Projects", href: "/services/hardware/automation-projects" },
            { label: "3D Printing", href: "/services/hardware/3d-printing" },
          ],
        },
        {
          label: "Business Services",
          href: "/services/business",
          icon: BarChart,
          subItems: [
            { label: "Digital Marketing", href: "/services/business/digital-marketing" },
            { label: "SEO Optimization", href: "/services/business/seo-optimization" },
            { label: "Content Writing", href: "/services/business/content-writing" },
            { label: "Branding", href: "/services/business/branding" },
            { label: "Business Analysis", href: "/services/business/business-analysis" },
            { label: "Consulting", href: "/services/business/consulting" },
            { label: "Reelographic", href: "/services/business/reelographic" },
          ],
        },
      ],
    },
    { title: "About", href: "/about", label: "ABOUT" },
    { title: "Courses", href: "/courses", label: "COURSES" },
    { title: "Internships", href: "/internships", label: "INTERNSHIPS" },
  ];

  useEffect(() => {
    const currentTlRefs = tlRefs.current;
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);

    const layout = () => {
      circleRefs.current.forEach((circle, i) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta =
          Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
        });

        const label = pill.querySelector(".pill-label");
        const hoverLabel = pill.querySelector(".pill-label-hover");

        if (label) gsap.set(label, { y: 0 });
        if (hoverLabel) gsap.set(hoverLabel, { y: h + 12, opacity: 0 });

        tlRefs.current[i]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(
          circle,
          { scale: 1.2, xPercent: -50, duration: 0.4, ease: "power2.out" },
          0,
        );
        if (label)
          tl.to(label, { y: -(h + 8), duration: 0.4, ease: "power2.out" }, 0);
        if (hoverLabel)
          tl.to(
            hoverLabel,
            { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
            0,
          );

        tlRefs.current[i] = tl;
      });
    };

    layout();
    window.addEventListener("resize", layout);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      currentTlRefs.forEach((tl) => tl?.kill());
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleEnter = (i) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    
    // Clean up animation on other elements
    tlRefs.current.forEach((tl, idx) => {
      if (idx !== i) {
        activeTweenRefs.current[idx]?.kill();
        activeTweenRefs.current[idx] = tl?.reverse();
      }
    });

    setHoveredIndex(i);
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.play();
  };

  const handleLeave = (i) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setHoveredIndex(null);
      const tl = tlRefs.current[i];
      if (!tl) return;
      activeTweenRefs.current[i]?.kill();
      activeTweenRefs.current[i] = tl.reverse();
    }, 200);
  };

  return (
    <nav
      className={cn(
        "fixed flex flex-col transition-all duration-700 ease-in-out will-change-transform z-10000",
        scrolled ? "nav-container-scrolled" : "nav-container-hidden",
      )}
      aria-label="Main navigation"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(108,150,162,0.15),transparent_40%)] pointer-events-none hidden dark:block"></div>

      <div
        className={cn(
          "transition-all duration-700 flex items-center border",
          scrolled
            ? theme === "dark"
              ? "min-h-14 sm:min-h-16 rounded-full px-4 sm:px-8 nav-blur-light"
              : "min-h-14 sm:min-h-16 rounded-full px-4 sm:px-8 nav-blur-dark"
            : "min-h-16 sm:min-h-20 bg-background/90 dark:bg-background/30 border-border/10 backdrop-blur-2xl",
        )}
      >
        <div className="w-full px-4 sm:px-6 md:px-12 flex items-center justify-between">
          <div
            className="flex items-center gap-2 flex-1 group cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-linear-to-br from-dsb-2 to-bs flex items-center justify-center shadow-lg shadow-neon-cyan/20 group-hover:scale-110 transition-all duration-500">
              <Rocket className="text-neon-cyan w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex flex-col">
              <span
                className={cn(
                  "font-bold tracking-tight text-xl sm:text-2xl leading-none transition-colors",
                  scrolled
                    ? theme === "dark"
                      ? "text-white"
                      : "text-dsb-1"
                    : "text-foreground",
                )}
              >
                11planets
              </span>
              <span
                className={cn(
                  "text-[9px] sm:text-[10px] font-bold tracking-widest uppercase leading-none mt-1 transition-colors",
                  scrolled ? "hidden" : "text-muted-foreground",
                )}
              >
                Innovation & Solutions
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center flex-2">
            <ul
              className="flex items-center gap-2 list-none m-0 p-0 h-full"
              role="menubar"
            >
              {navLinks.map((link, i) => {
                const isInternship = link.title === "Internships";
                return (
                  <li
                    key={link.title}
                    className="h-full relative group flex items-center"
                    role="none"
                    onMouseEnter={() => !isInternship && handleEnter(i)}
                    onMouseLeave={() => !isInternship && handleLeave(i)}
                  >
                    {isInternship ? (
                      <a
                        href={link.href}
                        role="menuitem"
                        aria-current={activeTab === link.href ? "page" : undefined}
                        onClick={() => setActiveTab(link.href)}
                        className={cn(
                          "nav-link-internship",
                          scrolled ? "h-9 text-xs" : "h-12 text-sm",
                          theme === "dark"
                            ? "bg-neon-cyan/5 text-neon-cyan"
                            : "bg-neon-cyan/10 text-dsb-1"
                        )}
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
                          </span>
                          <span>{link.label}</span>
                        </span>
                        {/* Shimmer effect */}
                        <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out z-0"></span>
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        role="menuitem"
                        aria-current={activeTab === link.href ? "page" : undefined}
                        onClick={(e) => {
                          if (link.href.startsWith("/")) {
                            e.preventDefault();
                            navigate(link.href);
                          }
                          setActiveTab(link.href);
                        }}
                        className={cn(
                          "nav-link-base",
                          scrolled ? "h-9" : "h-12",
                          activeTab === link.href
                            ? scrolled
                              ? theme === "dark"
                                ? "text-white"
                                : "text-dsb-1"
                              : "text-foreground"
                            : scrolled
                              ? theme === "dark"
                                ? "text-white/60 hover:text-white"
                                : "text-dsb-1/60 hover:text-dsb-1"
                              : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        <span
                          ref={(el) => (circleRefs.current[i] = el)}
                          className="absolute left-1/2 bottom-0 rounded-full z-1 block pointer-events-none bg-primary"
                          style={{ willChange: "transform" }}
                        />
                        <span className="relative z-2 h-full flex items-center">
                          <span className="pill-label block transition-all duration-300">
                            {link.label}
                          </span>
                          <span className="pill-label-hover absolute inset-0 flex items-center justify-center text-primary-foreground opacity-0 transition-all duration-300">
                            {link.label}
                          </span>
                        </span>
                      </a>
                    )}

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {link.subItems && hoveredIndex === i && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 z-50">
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="bg-white/90 dark:bg-dsb-1/95 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-2xl min-w-[300px] overflow-visible"
                          style={{
                            minWidth:
                              link.title === "Services"
                                ? "800px"
                                : link.title === "For Student"
                                  ? "260px"
                                  : "auto",
                          }}
                        >
                          {link.title === "Services" ? (
                            <div className="grid grid-cols-3 gap-6 w-full">
                              {link.subItems.map((sub) => (
                                <div
                                  key={sub.label}
                                  className="flex flex-col gap-2"
                                >
                                  <a
                                    href={sub.href}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      navigate(sub.href);
                                      setHoveredIndex(null);
                                    }}
                                    className="flex items-center gap-2 px-3 py-2 text-sm font-bold bg-muted/50 hover:bg-primary/10 hover:text-primary rounded-lg text-foreground/90 dark:text-gray-100 whitespace-nowrap border border-border/50 transition-colors"
                                  >
                                    {sub.icon && (
                                      <sub.icon className="w-4 h-4" />
                                    )}
                                    {sub.label}
                                  </a>
                                  <div className="bg-background/20 rounded-lg border border-primary/5 flex-col flex gap-1 p-2">
                                    {sub.subItems?.map((nested) => (
                                      <a
                                        key={nested.label}
                                        href={nested.href}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          navigate(nested.href);
                                          setHoveredIndex(null);
                                        }}
                                        className="block px-3 py-1.5 text-sm rounded-md hover:bg-primary/10 hover:text-primary transition-colors text-foreground/70 dark:text-gray-400 text-left"
                                      >
                                        {nested.label}
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            /* Default Dropdown Layout (e.g. For Student) */
                            <div className="flex flex-col gap-1">
                              {link.subItems.map((sub) => (
                                <div
                                  key={sub.label}
                                  className="relative group/sub"
                                >
                                  <a
                                    href={sub.href}
                                    onClick={(e) => {
                                      if (sub.href.startsWith('/')) {
                                        e.preventDefault();
                                        navigate(sub.href);
                                      }
                                    }}
                                    className="flex items-center justify-between px-4 py-2.5 text-sm font-bold rounded-lg hover:bg-primary/10 hover:text-primary transition-colors text-foreground/80 dark:text-gray-200 text-left whitespace-nowrap"
                                  >
                                    <span className="flex items-center">
                                      {sub.icon && (
                                        <sub.icon className="w-4 h-4 mr-3" />
                                      )}
                                      {sub.label}
                                    </span>
                                    {sub.subItems && (
                                      <span className="ml-2">›</span>
                                    )}
                                  </a>

                                  {/* Nested Dropdown for Student Projects */}
                                  {sub.subItems && (
                                    <div className="absolute left-full top-0 pl-2 hidden group-hover/sub:block z-50">
                                      <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="bg-white/90 dark:bg-dsb-1/95 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-2xl min-w-[850px]"
                                      >
                                        <div className="grid grid-cols-4 gap-4 w-full">
                                          {sub.subItems.map((nested) => (
                                            <div
                                              key={nested.label}
                                              className="flex flex-col gap-2"
                                            >
                                              <div className="px-3 py-2 text-sm font-bold bg-muted/50 rounded-lg text-foreground/90 dark:text-gray-100 border border-border/50">
                                                {nested.label}
                                              </div>
                                              <div className="bg-background/20 rounded-lg border border-primary/5 p-2 flex flex-col gap-1">
                                                {nested.subItems?.map(
                                                  (deepNested) => (
                                                    <a
                                                      key={deepNested.label}
                                                      href={deepNested.href}
                                                      onClick={(e) => {
                                                        if (deepNested.href.startsWith('/')) {
                                                          e.preventDefault();
                                                          navigate(deepNested.href);
                                                        }
                                                      }}
                                                      className="block px-3 py-1.5 text-sm rounded-md hover:bg-primary/10 hover:text-primary transition-colors text-foreground/70 dark:text-gray-400"
                                                    >
                                                      {deepNested.label}
                                                    </a>
                                                  ),
                                                )}
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </motion.div>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                 </li>
              );
            })}
            </ul>
          </div>

          <div className="flex items-center justify-end gap-2 flex-1">
            <ThemeToggle />
            <div className="h-6 w-1px bg-border/30 mx-1 hidden sm:block"></div>

            <SignedIn>
              <UserButton
                userProfileMode="navigation"
                userProfileUrl="/profile"
                appearance={{
                  elements: {
                    userButtonAvatarBox: "h-10 w-10 ring-2 ring-primary/20",
                    userButtonTrigger:
                      "focus:shadow-none hover:ring-2 hover:ring-primary hover:ring-offset-2 transition-all",
                  },
                }}
              />
            </SignedIn>

            <SignedOut>
              <Button
                onClick={() => navigate(`/sign-in?redirect=${encodeURIComponent(window.location.pathname + window.location.search)}`)}
                size="lg"
                className={cn(
                  "relative overflow-hidden rounded-full font-black bg-transparent transition-all duration-500 hidden sm:flex group active:scale-95 tracking-widest uppercase items-center justify-center border-2",
                  scrolled
                    ? "px-6 py-3 text-sm sm:text-base mr-3"
                    : "px-6 sm:px-10 py-6 sm:py-8 text-lg sm:text-xl",
                  "border-primary/70 dark:border-primary/60 shadow-md dark:shadow-none hover:bg-primary",
                )}
              >
                <span className="absolute inset-0 bg-linear-to-br from-primary via-afb to-bs opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out z-10"></span>
                <div className="relative z-20 flex items-center">
                  <Zap
                    className={cn(
                      "w-5 h-5 sm:w-6 sm:h-6 text-neon-cyan fill-neon-cyan group-hover:rotate-30deg group-hover:scale-125 transition-all duration-500",
                      "mr-2 sm:mr-3",
                      "dark:drop-shadow-[0_0_15px_rgba(0,224,255,1)]",
                    )}
                  />
                  <span
                    className={cn(
                      "transition-colors duration-500 group-hover:text-primary-foreground hidden sm:inline",
                      scrolled
                        ? theme === "dark"
                          ? "text-white"
                          : "text-dsb-1"
                        : "text-foreground",
                    )}
                  >
                    Get Started
                  </span>
                </div>
              </Button>
            </SignedOut>

            {/* Mobile Menu via StaggeredMenu */}
            <div className="md:hidden flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => menuRef.current?.toggle()}
                className="border-border/50 bg-background/50 backdrop-blur-sm text-foreground hover:bg-muted shrink-0 w-10 h-10 rounded-xl relative z-10001"
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
              <StaggeredMenu
                ref={menuRef}
                onMenuOpen={() => setIsMenuOpen(true)}
                onMenuClose={() => setIsMenuOpen(false)}
                position="right"
                items={navLinks.map((link) => ({
                  label: link.title,
                  link: link.href,
                  ariaLabel: link.label,
                }))}
                colors={
                  theme === "dark"
                    ? ["#031F30", "#39687A", "#6C96A2"]
                    : ["#FFFFFF", "#F0F9FF", "#6C96A2"]
                }
                accentColor={theme === "dark" ? "#6C96A2" : "#03314C"}
                menuButtonColor={
                  scrolled
                    ? theme === "dark"
                      ? "#FFFFFF"
                      : "#031F30"
                    : theme === "dark"
                      ? "#6C96A2"
                      : "#031F30"
                }
                isFixed={true}
                displaySocials={true}
                socialItems={[
                  { label: "LinkedIn", link: "#" },
                  { label: "GitHub", link: "#" },
                  { label: "Twitter", link: "#" },
                ]}
                showLogo={false}
                hideInternalToggle={true}
                openMenuButtonColor="#FFFFFF"
                footer={
                  <div className="w-full flex flex-col gap-3">
                    <SignedIn>
                      <UserButton
                        showName
                        userProfileMode="navigation"
                        userProfileUrl="/profile"
                        appearance={{
                          elements: {
                            userButtonAvatarBox:
                              "h-12 w-12 ring-2 ring-primary/20",
                            userButtonBox:
                              "flex-row-reverse w-full justify-between items-center bg-muted/30 p-4 rounded-2xl border border-border/50",
                            userButtonOuterIdentifier:
                              "text-foreground font-bold text-lg",
                          },
                        }}
                      />
                    </SignedIn>
                    <SignedOut>
                      <Button
                        onClick={() => {
                          setIsMenuOpen(false);
                          navigate(`/sign-in?redirect=${encodeURIComponent(window.location.pathname + window.location.search)}`);
                        }}
                        className="w-full rounded-xl py-8 text-xl font-bold bg-linear-to-br from-primary to-bs shadow-lg shadow-primary/20 text-white active:scale-95 transition-all"
                      >
                        Get Started
                      </Button>
                    </SignedOut>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>
      {!scrolled && (
        <div className="bg-linear-to-r from-transparent via-border/50 to-transparent h-1px w-full"></div>
      )}
    </nav>
  );
};

export default Navbar;