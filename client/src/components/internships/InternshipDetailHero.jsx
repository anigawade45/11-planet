import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Clock, Wallet, Users } from 'lucide-react';

const domainGradients = {
  "Software": "from-cyan-500/20 to-blue-500/20",
  "Research": "from-blue-500/20 to-indigo-500/20",
  "Hardware": "from-emerald-500/20 to-teal-500/20",
  "Design": "from-pink-500/20 to-rose-500/20",
  "Business": "from-orange-500/20 to-amber-500/20",
};

export default function InternshipDetailHero({ internship, Icon }) { // eslint-disable-line no-unused-vars
  return (
    <div className="w-full bg-muted/30 dark:bg-background pt-28 pb-16 md:pt-36 md:pb-24 border-b border-border relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative flex flex-col-reverse lg:flex-row gap-12 items-center lg:items-start text-center lg:text-left">
        <Link 
          to="/internships" 
          className="absolute -top-12 left-6 md:left-12 p-2 bg-card border border-border rounded-xl text-muted-foreground hover:text-blue-500 hover:border-blue-500/50 transition-all shadow-sm active:scale-95 group z-30"
          title="Back to Internships"
        >
          <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </Link>

        {/* Left Side: Content */}
        <div className="flex-1 space-y-6">


          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="flex items-center space-x-2 px-3 py-1 bg-blue-600/10 text-blue-500 rounded-full text-xs font-black uppercase tracking-widest border border-blue-500/20">
                <Icon size={14} className="text-blue-500" />
                <span>{internship.domain}</span>
              </div>
              <span className="px-3 py-1 bg-secondary border border-border rounded-full text-xs font-black text-muted-foreground uppercase tracking-widest">
                {internship.type}
              </span>
            </div>

            <h1 className="text-2xl md:text-5xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
              {internship.role}
            </h1>
            <p className="text-xl md:text-2xl font-bold text-blue-500 italic">
              at {internship.company}
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
            <div className="flex items-center gap-2 group">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 group-hover:scale-110 transition-transform">
                <Clock size={20} />
              </div>
              <div className="text-center lg:text-left">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Duration</p>
                <p className="text-sm font-bold text-foreground">{internship.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 group">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 group-hover:scale-110 transition-transform">
                <Wallet size={20} />
              </div>
              <div className="text-center lg:text-left">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Program Fee</p>
                <p className="text-sm font-bold text-foreground">{internship.stipend}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 group">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 group-hover:scale-110 transition-transform">
                <Users size={20} />
              </div>
              <div className="text-center lg:text-left">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Openings</p>
                <p className="text-sm font-bold text-foreground">{internship.maxStudents} Slots</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Image Card */}
        <div className="w-full md:w-3/4 lg:w-2/5 aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white dark:border-white/5 shrink-0 bg-muted group">
          {internship.posterUrl ? (
            <img
              src={internship.posterUrl}
              alt={internship.role}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${domainGradients[internship.domain]}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

      </div>
    </div>
  );
}
