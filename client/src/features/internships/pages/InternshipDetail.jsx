import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Monitor,
  Microscope,
  Cpu,
  Palette,
  Briefcase
} from 'lucide-react';
import { InternshipService } from '@/features/internships/services/internshipService';
import InternshipCard from '@/features/internships/components/InternshipCard';
import ApplyModal from '@/features/internships/components/ApplyModal';
import NotFound from '@/features/general/pages/NotFound';
import useSEO from '@/hooks/useSEO';

// New Modular Components
import InternshipDetailHero from '@/features/internships/components/InternshipDetailHero';
import InternshipDetailContent from '@/features/internships/components/InternshipDetailContent';
import InternshipDetailApplyCard from '@/features/internships/components/InternshipDetailApplyCard';

const domainIcons = {
  "Software": Monitor,
  "Research": Microscope,
  "Hardware": Cpu,
  "Design": Palette,
  "Business": Briefcase,
};

export default function InternshipDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSignedIn } = useUser();
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const [internship, setInternship] = useState(null);
  useSEO(internship ? internship.role : 'Internship Details', internship ? internship.description : 'Apply to elite tech internship opportunities tailored to software, research, design, and hardware fields.');
  const [loading, setLoading] = useState(true);
  const [allInternships, setAllInternships] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchInternship = async () => {
      try {
        setLoading(true);
        const [detailData, allData] = await Promise.all([
          InternshipService.getInternshipById(id),
          InternshipService.getInternships()
        ]);
        setInternship(detailData.data);
        setAllInternships(allData.internships || []);
      } catch (error) {
        console.error("Failed to fetch internship details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInternship();
  }, [id]);

  const relatedInternships = useMemo(() => {
    if (!internship) return [];
    return allInternships
      .filter(i => i.domain === internship.domain && i._id !== internship._id)
      .slice(0, 3);
  }, [internship, allInternships]);

  if (loading) return <div className="min-h-screen flex justify-center items-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div></div>;
  if (!internship) return <NotFound />;

  const Icon = domainIcons[internship.domain] || Briefcase;

  const handleApplyClick = () => {
    if (!isSignedIn) {
      navigate(`/sign-in?redirect=/internships/${id}`);
      return;
    }
    setIsApplyModalOpen(true);
  };

  return (
    <motion.main
      id="internship-detail-page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-background pb-32"
      role="main"
    >
      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        internshipId={id}
      />

      {/* Hero Section */}
      <InternshipDetailHero internship={internship} Icon={Icon} />

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-10 md:mt-24">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start relative overflow-visible">

          {/* Left: Scrollable Content */}
          <InternshipDetailContent internship={internship} />

          {/* Right: Sticky Apply CTA */}
          <InternshipDetailApplyCard 
            internship={internship} 
            handleApply={handleApplyClick} 
          />

        </div>

        {/* Related Internships Section */}
        {relatedInternships.length > 0 && (
          <div className="mt-20 md:mt-32 pt-16 md:pt-20 border-t border-border">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="space-y-2 text-center md:text-left">
                <h2 className="text-4xl font-black text-foreground">Explore Similar Roles</h2>
                <p className="text-muted-foreground font-medium">Other opportunities in the <span className="text-blue-500 font-bold">{internship.domain}</span> domain.</p>
              </div>
              <Link to="/internships" className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-foreground font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all group shrink-0">
                Browse All <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedInternships.map(item => (
                <InternshipCard
                  key={item._id}
                  id={item._id}
                  title={item.role}
                  domain={item.domain}
                  type={item.type}
                  duration={item.duration}
                  stipend={item.stipend}
                  skills={item.skills}
                  poster={item.posterUrl}
                  accentColor={item.accentColor}
                  variant="vertical"
                />
              ))}
            </div>
          </div>
        )}
      </div>

    </motion.main>
  );
}
