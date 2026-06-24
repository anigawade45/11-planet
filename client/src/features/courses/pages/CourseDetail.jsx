import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useCourseDetail } from '@/features/courses/hooks/useCourseDetail';
import CourseSyllabus from '@/features/courses/components/CourseSyllabus';
import CourseInstructor from '@/features/courses/components/CourseInstructor';
import '@/features/courses/css/CourseDetail.css';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { CourseService } from '@/features/courses/services/courseService';
import useSEO from '@/hooks/useSEO';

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
  const auth = useAuth();
  const { isSignedIn } = auth;
  const [searchParams, setSearchParams] = useSearchParams();

  const { course, loading } = useCourseDetail(id);
  useSEO(course ? course.title : 'Course Details', course ? course.description : 'Unlock your tech potential with our premium certified domain courses.');

  const [activeTab, setActiveTab] = useState('About');
  const [isEnrollSheetOpen, setIsEnrollSheetOpen] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [enrollmentStatus, setEnrollmentStatus] = useState(null);

  // Refs for scrolling to sections
  const aboutRef = useRef(null);
  const syllabusRef = useRef(null);
  const instructorRef = useRef(null);

  useEffect(() => {
    const fetchStatus = async () => {
      if (isSignedIn) {
        try {
          const res = await CourseService.getMyEnrollments();
          const match = res.data?.find(item => item.courseId._id === id);
          if (match) {
            setEnrollmentStatus(match.status);
            setIsEnrolled(match.status === 'Approved' || match.status === 'Pending');
          }
        } catch (error) {
          console.error("Failed to check enrollment status", error);
        }
      }
    };
    fetchStatus();
  }, [isSignedIn, id]);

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
    { name: 'Instructor', ref: instructorRef }
  ], [aboutRef, syllabusRef, instructorRef]);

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

  const handleConfirmEnrollment = useCallback(async (userData) => {
    setEnrollLoading(true);
    try {
      await CourseService.enrollInCourse(id, userData);
      setEnrollmentStatus('Pending');
      setIsEnrolled(true);
      toast.success("Enrollment request submitted successfully!");
    } catch (error) {
      console.error("Enrollment failed", error);
      toast.error(error.response?.data?.message || "Failed to submit enrollment request");
    } finally {
      setEnrollLoading(false);
    }
  }, [id]);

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
    <motion.main
      id="course-detail-page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-background pb-24 transition-colors duration-300"
      role="main"
    >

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
        </div>

        {/* Sticky Sidebar (Right) */}
        <div className="space-y-8 lg:sticky lg:top-[140px] self-start w-full">
          <CourseSidebar
            course={course}
            formattedPrice={formattedPrice}
            handleEnrollClick={handleEnrollClick}
            enrollmentStatus={enrollmentStatus}
          />
          <div ref={instructorRef} className="scroll-mt-40">
            <CourseInstructor instructor={course.instructor} />
          </div>
        </div>
      </div>



      {/* Mobile CTA Bar */}
      <CourseMobileCTA
        course={course}
        formattedPrice={formattedPrice}
        handleEnrollClick={handleEnrollClick}
        enrollmentStatus={enrollmentStatus}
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
        userProfile={auth}
      />


    </motion.main>
  );
};

export default CourseDetail;
