import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  Code,
  BookOpen,
  CheckCircle,
  MonitorPlay,
  Github,
  Youtube,
  ShoppingCart,
  FileText,
  Tag,
  Home
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import api from '../lib/api';

const getCategoryColor = (category) => {
  if (category?.includes('School')) return 'bg-rose-500/10 text-rose-600 border-none';
  if (category?.includes('Diploma')) return 'bg-amber-500/10 text-amber-600 border-none';
  if (category?.includes('UG')) return 'bg-emerald-500/10 text-emerald-600 border-none';
  if (category?.includes('PG')) return 'bg-violet-500/10 text-violet-600 border-none';
  return 'bg-blue-500/10 text-blue-600 border-none';
};

const getEmbedUrl = (url) => {
  if (!url) return '';
  if (url.includes('/embed/')) return url;
  
  let videoId = '';
  try {
    if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1]?.split(/[?#]/)[0];
    } else if (url.includes('youtube.com/watch')) {
      const urlParams = new URLSearchParams(url.split('?')[1]);
      videoId = urlParams.get('v');
    } else if (url.includes('youtube.com/shorts/')) {
      videoId = url.split('youtube.com/shorts/')[1]?.split(/[?#]/)[0];
    }
  } catch (e) {
    console.error('Error parsing video URL:', e);
  }
  
  return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
};

export default function StudentProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/projects/${id}`);
        setProject(data.data);
      } catch (error) {
        console.error('Failed to fetch project:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20 px-4 flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#39687a]"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20 px-4 flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h2>
        <button
          onClick={() => {
            const backUrl = location.state?.search 
              ? `/student-projects?${location.state.search}` 
              : '/student-projects';
            navigate(backUrl);
          }}
          className="px-6 py-3 bg-[#39687a] text-white rounded-xl font-bold dark:bg-white dark:text-[#031f30]"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const finalPrice = project.discountedPrice < project.basePrice ? project.discountedPrice : project.basePrice;
  const hasDiscount = project.discountedPrice < project.basePrice;

  return (
    <div className="min-h-screen bg-background pt-28 sm:pt-32 pb-20 px-4 sm:px-12 lg:px-16 font-sans">
      <div className="max-w-[1530px] mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={() => {
            const backUrl = location.state?.search 
              ? `/student-projects?${location.state.search}` 
              : '/student-projects';
            navigate(backUrl);
          }}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Projects</span>
        </button>

        {/* Hero Banner Area */}
        <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl group">
          <img 
            src={project.posterPath} 
            alt={project.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 sm:p-10">
            <div className="flex flex-wrap gap-3 mb-4">
              <Badge className={getCategoryColor(project.category)}>
                {project.category}
              </Badge>
              <Badge variant="outline" className="bg-white/20 text-white border-white/30 backdrop-blur-md">
                {project.subcategory}
              </Badge>
              {project.domain && (
                <Badge variant="outline" className="bg-white/20 text-white border-white/30 backdrop-blur-md">
                  {project.domain}
                </Badge>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              {project.name}
            </h1>
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-white/90 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/20">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Main Content (Left side, 2 columns) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Project Details */}
            <section className="bg-card border border-border rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={24} className="text-[#39687a]" />
                <h2 className="text-2xl font-bold text-foreground">Project Details</h2>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground">
                <p className="text-base leading-relaxed whitespace-pre-wrap">{project.details}</p>
              </div>
            </section>

            {/* Video Demo Section */}
            <section className="bg-card border border-border rounded-3xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Youtube size={24} className="text-red-500" /> Video Demonstration
              </h2>
              {project.videoDemoLink ? (
                <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-black">
                  <iframe
                    src={getEmbedUrl(project.videoDemoLink)}
                    title="Project Demo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <div className="aspect-video rounded-2xl border-2 border-dashed border-border flex flex-col justify-center items-center p-8 bg-muted/10 text-muted-foreground text-center">
                  <Youtube size={48} className="text-muted-foreground/30 mb-3" />
                  <span className="text-sm font-bold uppercase tracking-wider">Video demonstration is not provided for this project</span>
                </div>
              )}
            </section>
          </div>

          {/* Sticky Sidebar (Right side, 1 column) */}
          <div className="space-y-6">
            <div className="sticky top-32">
              
              {/* Pricing Card */}
              <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm mb-6">
                <h3 className="text-xl font-bold text-foreground mb-6">Pricing</h3>
                
                <div className="flex items-baseline gap-2 mb-2">
                  {hasDiscount && (
                    <span className="text-lg font-bold text-muted-foreground line-through">
                      ₹{project.basePrice}
                    </span>
                  )}
                  <span className="text-4xl font-black text-foreground">
                    {finalPrice === 0 ? 'Free' : `₹${finalPrice}`}
                  </span>
                </div>
                
                {hasDiscount && (
                  <Badge className="bg-emerald-500/10 text-emerald-600 mb-4">
                    You save: ₹{project.basePrice - project.discountedPrice}
                  </Badge>
                )}

                {project.documentPrice > 0 && (
                  <div className="mb-6 pt-4 border-t border-border">
                    <p className="text-sm font-bold text-muted-foreground mb-2">
                      Add Project Documents: <span className="text-emerald-600 font-black text-lg">+₹{project.documentPrice}</span>
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText size={16} />
                      <span>Includes full project documentation</span>
                    </div>
                  </div>
                )}

                <button className="w-full bg-[#39687a] hover:bg-[#39687a]/90 text-white text-base font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl transition-all active:scale-95 dark:bg-white dark:hover:bg-gray-100 dark:text-black">
                  <ShoppingCart size={22} /> Buy Now
                </button>
                <p className="text-xs text-center text-muted-foreground mt-3">
                  Instant delivery after payment
                </p>
              </div>

              {/* Quick Info Card */}
              <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-foreground mb-6">Quick Info</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Home size={20} className="text-[#39687a] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Category</p>
                      <p className="text-sm font-semibold text-foreground">{project.category}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText size={20} className="text-[#39687a] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Subcategory</p>
                      <p className="text-sm font-semibold text-foreground">{project.subcategory}</p>
                    </div>
                  </div>

                  {project.domain && (
                    <div className="flex items-start gap-3">
                      <Code size={20} className="text-[#39687a] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Domain</p>
                        <p className="text-sm font-semibold text-foreground">{project.domain}</p>
                      </div>
                    </div>
                  )}

                  {project.documentPath && (
                    <div className="flex items-start gap-3">
                      <FileText size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Documents</p>
                        <p className="text-sm font-semibold text-emerald-600">Available</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
