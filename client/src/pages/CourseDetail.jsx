import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';
import api from '../lib/api';
import Testimonials from '../components/home/Testimonials';
import CourseSyllabus from '@/features/courses/components/CourseSyllabus';
import CourseInstructor from '@/features/courses/components/CourseInstructor';
import '@/features/courses/styles/CourseDetail.css';
import { ArrowLeft } from 'lucide-react';

import CourseHero from '@/features/courses/components/CourseHero';
import CourseTabs from '@/features/courses/components/CourseTabs';
import CourseAbout from '@/features/courses/components/CourseAbout';
import CourseSidebar from '@/features/courses/components/CourseSidebar';
import CourseMobileCTA from '@/features/courses/components/CourseMobileCTA';
import EnrollSheet from '@/features/courses/components/EnrollSheet';
import CourseDetailLoading from '@/features/courses/components/CourseDetailLoading';

const HEADER_OFFSET = 130;

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);

  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/courses/${id}`);
        setCourse(data.data);
      } catch (error) {
        console.error("Failed to fetch course details", error);
        setCourse(null);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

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
    // Handle ?enroll=true auto-trigger from CourseCard button
    if (course && searchParams.get('enroll') === 'true') {
      if (!isSignedIn) {
        navigate(`/sign-in?redirect=/courses/${id}?enroll=true`);
      } else {
        setIsEnrollSheetOpen(true);
        // Clear param so sheet doesn't instantly re-open if manully closed
        searchParams.delete('enroll');
        setSearchParams(searchParams, { replace: true });
      }
    }
  }, [course, id, searchParams, isSignedIn, navigate, setSearchParams]);

  // Hooks must be at the top level
  const scrollToSection = useCallback((ref, tabName) => {
    setActiveTab(tabName);

    if (ref?.current) {
      const offsetTop =
        ref.current.getBoundingClientRect().top +
        window.scrollY -
        HEADER_OFFSET;

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }, []);

  const tabs = useMemo(() => [
    { name: 'About', ref: aboutRef },
    { name: 'Syllabus', ref: syllabusRef },
    { name: 'Instructor', ref: instructorRef },
    { name: 'Reviews', ref: reviewsRef }
  ], [aboutRef, syllabusRef, instructorRef, reviewsRef]);

  const shortDescription = useMemo(() => {
    return course?.description?.split('.')[0] || '';
  }, [course]);

  const formattedPrice = useMemo(() => {
    if (!course) return '';
    return course.price === 0 ? "Free" : `₹${course.price}`;
  }, [course]);

  // Memoized handlers
  const handleEnrollClick = useCallback(() => {
    if (!isSignedIn) {
      navigate(`/sign-in?redirect=/courses/${id}?enroll=true`);
    } else {
      setIsEnrollSheetOpen(true);
    }
  }, [isSignedIn, navigate, id]);

  const handleConfirmEnrollment = useCallback(async () => {
    setEnrollLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setEnrollLoading(false);
    setIsEnrolled(true);
  }, []);

  const handleTabClick = useCallback((tab) => {
    scrollToSection(tab.ref, tab.name);
  }, [scrollToSection]);

  const formattedStudents = useMemo(() => {
    return course?.enrolled?.toLocaleString() || '0';
  }, [course]);

  // Early return after hooks
  if (loading) {
    return <CourseDetailLoading />;
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-bold text-muted-foreground bg-background transition-colors duration-300">
        Course not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 transition-colors duration-300">

      {/* Hero Section */}
      <CourseHero
        course={course}
        shortDescription={shortDescription}
        formattedStudents={formattedStudents}
        handleEnrollClick={handleEnrollClick}
      />

      {/* Sticky Tabs Navigation */}
      <CourseTabs
        tabs={tabs}
        activeTab={activeTab}
        handleTabClick={handleTabClick}
      />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12 relative pb-20 items-start">

        {/* Scrollable Content (Left) */}
        <div className="lg:col-span-2 space-y-16 sm:space-y-24">
          <CourseAbout course={course} aboutRef={aboutRef} />

          <div ref={syllabusRef} className="scroll-mt-40">
            <CourseSyllabus syllabus={course.syllabus} />
          </div>

          <div ref={instructorRef} className="scroll-mt-40">
            <CourseInstructor instructor={course.instructor} />
          </div>
        </div>

        {/* Sticky Sidebar (Right) */}
        <CourseSidebar
          formattedPrice={formattedPrice}
          handleEnrollClick={handleEnrollClick}
        />
      </div>

      {/* Reviews Section */}
      <div ref={reviewsRef} className="w-full border-t border-border py-12 md:py-20 mt-8 md:mt-10 scroll-mt-20 overflow-hidden relative reviews-gradient-mask">
        <Testimonials />
      </div>

      {/* Mobile CTA Bar */}
      <CourseMobileCTA
        course={course}
        formattedPrice={formattedPrice}
        handleEnrollClick={handleEnrollClick}
      />

      {/* Enrollment Popup */}
      <EnrollSheet
        isOpen={isEnrollSheetOpen}
        onOpenChange={setIsEnrollSheetOpen}
        course={course}
        isEnrolled={isEnrolled}
        enrollLoading={enrollLoading}
        formattedPrice={formattedPrice}
        handleConfirmEnrollment={handleConfirmEnrollment}
      />

    </div>
  );
};

export default CourseDetail;
