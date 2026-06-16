import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function InternshipDetailContent({ internship }) {
  return (
    <div className="flex-1 w-full space-y-20">

      {/* About Section */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-foreground flex items-center gap-4">
          <span className="w-2 h-10 bg-blue-600 rounded-full" />
          Opportunity Overview
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-4xl">
          {internship.description}
        </p>
      </section>

      {/* What You'll Learn Grid */}
      <section className="space-y-8 p-6 md:p-12 bg-secondary/30 border border-border rounded-[2rem]">
        <h3 className="text-2xl font-bold text-foreground">What You'll Gain</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {internship.whatYouLearn.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 group">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                <CheckCircle2 size={18} className="text-emerald-500 group-hover:text-white" />
              </div>
              <span className="text-foreground font-bold text-lg leading-snug">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Requirements List */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-foreground flex items-center gap-4">
          <span className="w-2 h-10 bg-blue-600 rounded-full" />
          Requirements
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {internship.requirements.map((req, idx) => (
            <div key={idx} className="flex items-center gap-4 p-5 bg-card border border-border rounded-2xl hover:border-blue-500/30 transition-colors">
              <div className="w-3 h-3 rounded-full bg-blue-600 shrink-0" />
              <span className="text-lg font-medium text-muted-foreground">{req}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mentor Profile */}
      {internship.mentor && (
        <section className="pt-12 border-t border-border">
          <h3 className="text-2xl font-bold text-foreground mb-8">Guided By</h3>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 p-6 md:p-8 bg-card border border-border rounded-[2rem] shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-blue-500 transform translate-x-4 -translate-y-4">
              <span className="text-8xl font-black italic">MENTOR</span>
            </div>

            <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden shrink-0 border-8 border-secondary group-hover:border-blue-500/20 transition-all duration-700">
              <img
                src={internship.mentor.photoUrl}
                alt={internship.mentor.name}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <div>
                <h4 className="text-2xl font-bold text-foreground">{internship.mentor.name}</h4>
                <p className="text-blue-500 font-bold tracking-widest uppercase text-sm">{internship.mentor.title}</p>
              </div>
              <p className="text-muted-foreground italic leading-relaxed">
                Expert in {internship.domain} with over 10 years of industry experience. Dedicated to helping students bridge the gap between academia and professional excellence.
              </p>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
