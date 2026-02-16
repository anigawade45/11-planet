import React, { useEffect, useRef, useState } from 'react'
import ThemeToggle from '../ui/ThemeToggle'
import { LogIn, Menu, X, User, Settings, LogOut, ChevronRight, Zap } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { gsap } from 'gsap'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { useTheme } from "../../context/ThemeContext"
import "@/css/navbar.css"
import { StaggeredMenu } from "../StaggeredMenu"

const Navbar = () => {
  const { theme } = useTheme();
  const isLoggedIn = false;
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('#home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);

  const navLinks = [
    { title: 'Home', href: '#home', label: 'HOME' },
    { title: 'Services', href: '#services', label: 'SERVICES' },
    { title: 'About', href: '#about', label: 'ABOUT' },
    { title: 'Contact', href: '#contact', label: 'CONTACT' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);

    const layout = () => {
      circleRefs.current.forEach((circle, i) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`
        });

        const label = pill.querySelector('.pill-label');
        const hoverLabel = pill.querySelector('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (hoverLabel) gsap.set(hoverLabel, { y: h + 12, opacity: 0 });

        tlRefs.current[i]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 0.4, ease: 'power2.out' }, 0);
        if (label) tl.to(label, { y: -(h + 8), duration: 0.4, ease: 'power2.out' }, 0);
        if (hoverLabel) tl.to(hoverLabel, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0);

        tlRefs.current[i] = tl;
      });
    };

    layout();
    window.addEventListener('resize', layout);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', layout);
      tlRefs.current.forEach(tl => tl?.kill());
    };
  }, []);

  const handleEnter = (i) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.play();
  };

  const handleLeave = (i) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.reverse();
  };

  return (
    <nav
      className={cn(
        "fixed flex flex-col transition-all duration-700 ease-in-out will-change-transform z-[10000]",
        scrolled ? "nav-container-scrolled" : "nav-container-hidden"
      )}
      aria-label="Main navigation"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(108,150,162,0.15),transparent_40%)] pointer-events-none hidden dark:block"></div>

      <div className={cn(
        "transition-all duration-700 flex items-center border",
        scrolled
          ? theme === 'dark'
            ? "min-h-14 sm:min-h-16 rounded-full px-4 sm:px-8 nav-blur-dark"
            : "min-h-14 sm:min-h-16 rounded-full px-4 sm:px-8 nav-blur-light"
          : "min-h-16 sm:min-h-20 bg-background/90 dark:bg-background/30 border-border/10 backdrop-blur-2xl"
      )}>
        <div className="w-full px-4 sm:px-6 md:px-12 flex items-center justify-between">

          <div className="flex items-center gap-2 flex-1 group cursor-pointer" onClick={() => window.location.href = '#'}>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-linear-to-br from-primary to-bs flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-all duration-500">
              <span className="text-primary-foreground font-bold font-mono text-lg sm:text-xl">11</span>
            </div>
            <span className={cn(
              "font-bold tracking-wide text-lg sm:text-xl hidden xs:block italic transition-colors",
              scrolled ? (theme === 'dark' ? "text-dsb-1" : "text-white") : "text-foreground"
            )}>
              <span className="text-afb">planets</span>
            </span>
          </div>

          <div className="hidden md:flex items-center justify-center flex-2">
            <ul className="flex items-center gap-2 list-none m-0 p-0 h-full" role="menubar">
              {navLinks.map((link, i) => (
                <li key={link.title} className="h-full" role="none">
                  <a
                    href={link.href}
                    role="menuitem"
                    aria-current={activeTab === link.href ? "page" : undefined}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                    onClick={() => setActiveTab(link.href)}
                    className={cn(
                      "nav-link-base",
                      scrolled ? "h-9" : "h-12",
                      activeTab === link.href
                        ? (scrolled ? (theme === 'dark' ? "text-dsb-1" : "text-white") : "text-foreground")
                        : (scrolled ? (theme === 'dark' ? "text-dsb-1/60 hover:text-dsb-1" : "text-white/60 hover:text-white") : "text-muted-foreground hover:text-foreground")
                    )}
                  >
                    <span
                      ref={el => circleRefs.current[i] = el}
                      className="absolute left-1/2 bottom-0 rounded-full z-1 block pointer-events-none bg-primary"
                      style={{ willChange: 'transform' }}
                    />
                    <span className="relative z-2 block h-full flex items-center">
                      <span className="pill-label block transition-all duration-300">
                        {link.label}
                      </span>
                      <span className="pill-label-hover absolute inset-0 flex items-center justify-center text-primary-foreground opacity-0 transition-all duration-300">
                        {link.label}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-end gap-5 flex-1">
            <ThemeToggle />
            <div className="h-6 w-[1px] bg-border/30 mx-1 hidden sm:block"></div>

            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden ring-offset-background transition-all hover:ring-2 hover:ring-primary hover:ring-offset-2">
                    <Avatar className="h-full w-full">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">JD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 mt-2 bg-popover border-border text-foreground shadow-2xl" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-2 py-1">
                      <p className="text-sm font-bold leading-none text-foreground">John Doe</p>
                      <p className="text-xs leading-none text-muted-foreground">john@example.com</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-border/50" />
                  <DropdownMenuItem className="cursor-pointer gap-2 py-3 rounded-md hover:bg-muted hover:text-foreground transition-colors">
                    <User className="h-4 w-4 text-primary" />
                    <span className="font-medium">Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border/50" />
                  <DropdownMenuItem className="cursor-pointer gap-2 py-3 rounded-md text-red-500 focus:text-red-500 focus:bg-red-500/10">
                    <LogOut className="h-4 w-4" />
                    <span className="font-medium">Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                size="lg"
                className={cn(
                  "relative overflow-hidden rounded-full font-black bg-transparent transition-all duration-500 hidden sm:flex group active:scale-95 tracking-widest uppercase items-center justify-center border-2",
                  scrolled ? "size-10 sm:size-12 p-0 text-lg sm:text-xl" : "px-6 sm:px-10 py-6 sm:py-8 text-lg sm:text-xl",
                  "border-primary/70 dark:border-primary/60 shadow-md dark:shadow-none hover:bg-primary"
                )}
              >
                <span className="absolute inset-0 bg-linear-to-br from-primary via-afb to-bs opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out z-10"></span>
                <div className="relative z-20 flex items-center">
                  <Zap className={cn(
                    "w-5 h-5 sm:w-6 sm:h-6 text-neon-cyan fill-neon-cyan group-hover:rotate-[30deg] group-hover:scale-125 transition-all duration-500",
                    !scrolled && "mr-0 sm:mr-3",
                    "dark:drop-shadow-[0_0_15px_rgba(0,224,255,1)]"
                  )} />
                  {!scrolled && (
                    <span className={cn(
                      "transition-colors duration-500 group-hover:text-primary-foreground hidden sm:inline",
                      scrolled ? (theme === 'dark' ? "text-dsb-1" : "text-white") : "text-foreground"
                    )}>
                      Get Started
                    </span>
                  )}
                </div>
              </Button>
            )}

            {/* Mobile Menu via StaggeredMenu */}
            <div className="md:hidden flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => menuRef.current?.toggle()}
                className="border-border/50 bg-background/50 backdrop-blur-sm text-foreground hover:bg-muted shrink-0 w-10 h-10 rounded-xl relative z-[10001]"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <StaggeredMenu
                ref={menuRef}
                onMenuOpen={() => setIsMenuOpen(true)}
                onMenuClose={() => setIsMenuOpen(false)}
                position="right"
                items={navLinks.map(link => ({
                  label: link.title,
                  link: link.href,
                  ariaLabel: link.label
                }))}
                colors={theme === 'dark'
                  ? ['#031F30', '#39687A', '#6C96A2']
                  : ['#FFFFFF', '#F0F9FF', '#6C96A2']}
                accentColor={theme === 'dark' ? '#6C96A2' : '#03314C'}
                menuButtonColor={scrolled
                  ? (theme === 'dark' ? "#39687a" : "#FFFFFF")
                  : (theme === 'dark' ? "#6C96A2" : "#031F30")}
                isFixed={true}
                displaySocials={true}
                socialItems={[
                  { label: 'LinkedIn', link: '#' },
                  { label: 'GitHub', link: '#' },
                  { label: 'Twitter', link: '#' }
                ]}
                showLogo={false}
                hideInternalToggle={true}
                openMenuButtonColor="#FFFFFF"
                footer={
                  <Button className="w-full rounded-xl py-6 font-bold bg-linear-to-br from-primary to-bs shadow-lg shadow-primary/20 text-white">
                    Get Started
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </div>
      {!scrolled && <div className="bg-linear-to-r from-transparent via-border/50 to-transparent h-[1px] w-full"></div>}
    </nav>
  )
}

export default Navbar
