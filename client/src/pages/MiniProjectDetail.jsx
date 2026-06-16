import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Code, BookOpen, CheckCircle, MonitorPlay, Github, Youtube, ShoppingCart } from 'lucide-react';
import { mockProjects } from './MiniProjects'; // Importing the mock data

const HoverVideoPlayer = ({ url }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const src = isPlaying ? `${url}?autoplay=1&mute=1&controls=0` : url;
  
  return (
    <div 
      className="relative w-full aspect-video rounded-2xl overflow-hidden border border-border shadow-md"
      onMouseEnter={() => setIsPlaying(true)}
      onMouseLeave={() => setIsPlaying(false)}
    >
      <iframe
        src={src}
        title="Project Demo Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full pointer-events-none" 
      ></iframe>
      <div className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
        <div className="bg-red-600 text-white rounded-full p-4 shadow-lg backdrop-blur-md">
          <Youtube size={36} fill="currentColor" />
        </div>
      </div>
    </div>
  );
};

export default function MiniProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundProject = mockProjects.find(p => p._id === id);
    if (foundProject) {
      setProject(foundProject);
    }
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20 px-4 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 sm:pt-32 pb-20 px-4 sm:px-12 lg:px-16 font-sans">
      <div className="max-w-[1530px] mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/mini-projects')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Projects</span>
        </button>

        {/* Hero Banner Area */}
        <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl group">
          <img 
            src={project.posterUrl} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-8 sm:p-12">
            <div className="flex gap-3 mb-4">
              <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-bold border border-white/30">
                {project.domain}
              </span>
              <span 
                className="px-4 py-1.5 rounded-full text-white text-sm font-bold border border-white/30"
                style={{ backgroundColor: project.accentColor }}
              >
                {project.price}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              {project.title}
            </h1>
            <div className="flex items-center gap-6 text-white/80 font-medium">
              <span className="flex items-center gap-2">
                <Clock size={18} /> {project.duration}
              </span>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content (Left side, 2 columns) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Video Demo Section */}
            {project.videoLink && (
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Youtube className="text-red-500" /> Project Demo
                </h2>
                <HoverVideoPlayer url={project.videoLink} />
              </section>
            )}

            {/* Description Section */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </section>

            {/* Key Learnings */}
            <section className="bg-secondary/30 rounded-3xl p-8 border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <BookOpen className="text-blue-500" /> Key Learnings
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.learnings.map((learning, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={20} />
                    <span className="text-foreground font-medium">{learning}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Milestones / Tasks removed as requested */}
          </div>

          {/* Sticky Sidebar (Right side, 1 column) */}
          <div className="space-y-8">
            <div className="sticky top-32">
              
              {/* Tech Stack Card */}
              <div className="bg-card border border-border rounded-3xl p-8 shadow-sm mb-8">
                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Code className="text-blue-500" /> Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="bg-secondary text-foreground font-medium px-4 py-2 rounded-xl text-sm border border-border">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prerequisites Card */}
              <div className="bg-card border border-border rounded-3xl p-8 shadow-sm mb-8">
                <h3 className="text-xl font-bold text-foreground mb-6">Prerequisites</h3>
                <ul className="space-y-3 text-muted-foreground font-medium">
                  {project.prerequisites.map((prereq, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      {prereq}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="bg-card border border-border rounded-3xl p-8 shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground font-medium text-lg">Price</span>
                  <span className="text-3xl font-black text-foreground">{project.price}</span>
                </div>
                <button className="w-full bg-blue-600 text-white hover:bg-blue-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95 text-lg">
                  <ShoppingCart size={22} /> Buy Now
                </button>
                <p className="text-xs text-center text-muted-foreground mt-2">
                  Instant access to source code and complete video tutorial
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
