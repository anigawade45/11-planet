import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import { Star, Clock, BarChart, Users, CheckCircle2, Globe, Award, PlayCircle, ShieldCheck, BookOpen } from 'lucide-react';
import { courses } from '../../data/courses';
import Testimonials from '../home/Testimonials';
import '../../css/CourseDetail.css';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [course, setCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('About');
  const [isEnrollSheetOpen, setIsEnrollSheetOpen] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollLoading, setEnrollLoading] = useState(false);

  // Refs for scrolling to sections
  const aboutRef = useRef(null);
  const syllabusRef = useRef(null);
  const instructorRef = useRef(null);
  const reviewsRef = useRef(null);

  useEffect(() => {
    const found = courses.find(c => c.id === id);
    if (found) {
      setCourse(found);
    } else {
      navigate('/courses');
    }
  }, [id, navigate]);

  useEffect(() => {
    // Handle ?enroll=true auto-trigger from CourseCard button
    if (course && searchParams.get('enroll') === 'true') {
      if (!isSignedIn) {
        navigate('/sign-in');
      } else {
        setIsEnrollSheetOpen(true);
        // Clear param so sheet doesn't instantly re-open if manully closed
        searchParams.delete('enroll');
        setSearchParams(searchParams, { replace: true });
      }
    }
  }, [course, searchParams, isSignedIn, navigate, setSearchParams]);

  if (!course) return null;

  const handleEnrollClick = () => {
    if (!isSignedIn) {
      navigate('/sign-in');
    } else {
      setIsEnrollSheetOpen(true);
    }
  };

  const handleConfirmEnrollment = () => {
    setEnrollLoading(true);
    setTimeout(() => {
      setEnrollLoading(false);
      setIsEnrolled(true);
    }, 1200);
  };

  // Scroll function for tabs
  const scrollToSection = (ref, tabName) => {
    setActiveTab(tabName);
    if (ref && ref.current) {
      // Calculate offset minus sticky header heights
      const offsetTop = ref.current.getBoundingClientRect().top + window.scrollY - 130;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const tabs = [
    { name: 'About', ref: aboutRef },
    { name: 'Syllabus', ref: syllabusRef },
    { name: 'Instructor', ref: instructorRef },
    { name: 'Reviews', ref: reviewsRef }
  ];

  return (
    <div className="min-h-screen bg-background pb-24 transition-colors duration-300">

      {/* Coursera-style Hero Banner Section */}
      <div className="w-full bg-muted/30 dark:bg-background pt-28 pb-16 md:pt-36 md:pb-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col-reverse lg:flex-row gap-12 items-center lg:items-start">

          {/* Hero Content (Left side, ~60%) */}
          <div className="w-full lg:w-3/5 flex flex-col justify-center h-full text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 mb-6 font-bold text-muted-foreground text-sm tracking-wider uppercase">
              <span>{course.domain}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/80" />
              <span>{course.level} Specialization</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-[1.1] tracking-tight text-foreground">
              {course.title}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {course.tagline}. {course.description.split('.')[0]}.
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6 text-sm md:text-base font-medium mb-10">
              <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-lg">{course.rating}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="w-5 h-5 opacity-70" />
                {course.studentsEnrolled.toLocaleString()} already enrolled
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-5 h-5 opacity-70" />
                {course.duration}
              </div>
            </div>

            {/* Desktop Enroll CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={handleEnrollClick}
                className="w-full sm:w-auto px-10 py-4 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold rounded-xl shadow-lg hover:shadow-primary/30 dark:bg-white dark:hover:bg-gray-100 dark:text-black transition-all active:scale-95 text-center"
              >
                Enroll Now
              </button>
              <p className="text-sm font-medium text-muted-foreground">
                <span className="font-bold text-foreground">Starts today.</span> Financial aid available
              </p>
            </div>
          </div>

          {/* Poster Image (Right side, ~40%) */}
          <div className="w-full md:w-2/3 lg:w-2/5 aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative group border border-white/10 shrink-0">
            <img
              src={course.poster}
              alt={course.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

        </div>
      </div>

      {/* Coursera-style Sticky Navigation Bar */}
      <div className="sticky top-[64px] md:top-[72px] z-40 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex overflow-x-auto hide-scrollbar gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => scrollToSection(tab.ref, tab.name)}
                className={`py-4 text-sm md:text-base font-bold transition-all whitespace-nowrap border-b-[3px] ${activeTab === tab.name
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                  }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area (2-column on large screens) */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12 relative pb-20 items-start">

        {/* Scrollable Content (Left, 2 cols) */}
        <div className="lg:col-span-2 space-y-24">

          {/* About Section */}
          <div ref={aboutRef} className="scroll-mt-40">
            <h3 className="text-3xl font-extrabold text-foreground mb-6 inline-block border-b-4 border-primary pb-2 rounded-sm">About This Course</h3>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mb-10">
              {course.description}
            </p>

            <div className="bg-muted/50 border border-border p-6 md:p-8 rounded-2xl">
              <h4 className="text-2xl font-bold text-foreground mb-6">What you'll learn</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
                {course.whatYouLearn.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium text-15px leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">100% online</p>
                  <p className="text-muted-foreground text-sm">Start instantly and learn at your own schedule.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <BarChart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">Flexible deadlines</p>
                  <p className="text-muted-foreground text-sm">Reset deadlines in accordance to your schedule.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">Shareable Certificate</p>
                  <p className="text-muted-foreground text-sm">Earn a certificate upon completion.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-lg">{course.level} Level</p>
                  <p className="text-muted-foreground text-sm">No prior experience required.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Syllabus Section */}
          <div ref={syllabusRef} className="scroll-mt-40">
            <h3 className="text-3xl font-extrabold text-foreground mb-8 inline-block border-b-4 border-primary pb-2 rounded-sm">Modules</h3>
            <Accordion type="single" collapsible className="w-full space-y-4 bg-muted/20 p-2 rounded-2xl border border-border">
              {course.syllabus.map((weekData) => (
                <AccordionItem
                  key={weekData.week}
                  value={`week-${weekData.week}`}
                  className="bg-card border border-border rounded-xl px-4 shadow-sm"
                >
                  <AccordionTrigger className="text-left py-5 px-2 hover:no-underline">
                    <div>
                      <span className="text-primary font-bold text-sm uppercase tracking-wider block mb-1">Week {weekData.week}</span>
                      <span className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">{weekData.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 px-2">
                    <p className="text-muted-foreground mb-4">In this module, you will explore foundational concepts and engage with hands-on labs.</p>
                    <ul className="space-y-4">
                      {weekData.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-3 bg-muted/40 p-3 rounded-lg border border-border/50">
                          <PlayCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-foreground text-base tracking-wide font-medium">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Instructor Section */}
          <div ref={instructorRef} className="scroll-mt-40">
            <div className="mb-8">
              <h3 className="text-3xl font-extrabold text-foreground inline-block border-b-4 border-primary pb-2 rounded-sm">Instructor</h3>
            </div>
            <div className="bg-card border border-border rounded-3xl p-8 max-w-3xl flex flex-col sm:flex-row gap-8 items-center sm:items-start shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-muted shadow-xl shrink-0">
                <img
                  src={course.instructor.photo}
                  alt={course.instructor.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=" + course.instructor.name }}
                />
              </div>
              <div className="text-center sm:text-left flex-grow">
                <h4 className="text-3xl font-bold text-foreground mb-2">{course.instructor.name}</h4>
                <p className="text-primary font-bold mb-4 text-lg">{course.instructor.title}</p>
                <div className="flex gap-4 items-center justify-center sm:justify-start mb-6 text-muted-foreground font-medium text-sm">
                  <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 400k+ Learners</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> 12 Courses</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-base text-justify">
                  {course.instructor.bio}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Sticky Sidebar Pricing Widget (Right, 1 col) hidden on mobile */}
        <div className="hidden lg:block sticky top-[160px]">
          <div className="bg-card border border-border p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div>
              <p className="text-muted-foreground font-bold mb-2 uppercase tracking-wider text-sm">Professional Certificate</p>
              <h3 className="text-4xl font-extrabold text-foreground flex items-baseline gap-2">
                {course.price === 0 ? "Free" : `₹${course.price}`}
              </h3>
            </div>

            <button
              onClick={handleEnrollClick}
              className="w-full py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-2xl shadow-xl hover:shadow-primary/30 dark:bg-white dark:hover:bg-gray-100 dark:text-black active:scale-95 transition-all text-xl"
            >
              Enroll Now
            </button>
            <p className="text-center text-sm font-semibold text-muted-foreground">14-day money-back guarantee</p>

            <div className="w-full h-px bg-border my-2"></div>

            <ul className="space-y-5 text-sm font-medium text-muted-foreground">
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Full lifetime access</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Access on mobile and TV</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Shareable certificate of completion</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span>Downloadable resources</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* Reviews Section (Full Width, Bleeding Edge) */}
      <div ref={reviewsRef} className="w-full border-t border-border py-12 md:py-20 mt-8 md:mt-10 scroll-mt-20 overflow-hidden relative reviews-gradient-mask">
        <Testimonials />
      </div>

      {/* Sticky Mobile CTA Bar (Viewable only on smaller screens) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-xl border-t border-border p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50 flex items-center justify-between animate-in slide-in-from-bottom-full">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-muted-foreground uppercase">Price</span>
          <span className="text-2xl font-black text-foreground">
            {course.price === 0 ? <span className="text-emerald-500">Free</span> : `₹${course.price}`}
          </span>
        </div>
        <button
          onClick={handleEnrollClick}
          className="px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground dark:bg-white dark:hover:bg-gray-100 dark:text-black text-lg font-bold rounded-2xl shadow-xl transition-all active:scale-95 flex-grow max-w-sm text-center"
        >
          Enroll Now
        </button>
      </div>

      {/* Enroll Modal (Sheet) - Original logic untouched */}
      <Sheet open={isEnrollSheetOpen} onOpenChange={setIsEnrollSheetOpen}>
        <SheetContent side="bottom" className="sm:max-w-md sm:mx-auto sm:side-right sm:h-[100dvh] h-[60dvh] rounded-t-3xl sm:rounded-none flex flex-col justify-between z-[100]">
          <div>
            <SheetHeader className="text-left mb-6">
              <SheetTitle className="text-2xl font-bold">Enroll Now</SheetTitle>
              <SheetDescription className="text-base">
                You are about to enroll in <span className="font-bold text-foreground">{course.title}</span>.
              </SheetDescription>
            </SheetHeader>

            {!isEnrolled && (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-muted p-4 rounded-xl border border-border">
                  <span className="font-semibold text-foreground">Total Payable</span>
                  <span className="text-xl font-black">
                    {course.price === 0 ? <span className="text-emerald-500">Free</span> : `₹${course.price}`}
                  </span>
                </div>
              </div>
            )}
          </div>

          {isEnrolled ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-6 animate-in fade-in zoom-in mb-auto h-full mt-10">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2">You are enrolled!</h3>
                <p className="text-muted-foreground">Your learning journey begins now.</p>
              </div>
              <button
                onClick={() => setIsEnrollSheetOpen(false)}
                className="w-full py-4 bg-foreground text-background font-bold rounded-xl hover:bg-foreground/90 transition-colors mt-8"
              >
                Go to Learning
              </button>
            </div>
          ) : (
            <SheetFooter className="mt-8 pt-4 pb-4">
              <button
                onClick={handleConfirmEnrollment}
                disabled={enrollLoading}
                className="w-full py-4 bg-primary text-primary-foreground font-black text-lg rounded-2xl shadow-xl hover:shadow-primary/25 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center"
              >
                {enrollLoading ? 'Processing...' : 'Confirm Enrollment'}
              </button>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>

    </div>
  );
};

export default CourseDetail;
