import React from 'react';
import { Globe, MessageSquare, Camera, Image as ImageIcon, Contact2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const WebsiteModulesCard = () => {
  return (
    <div className="unified-card p-6 md:p-8 relative overflow-hidden" id="website-modules-card">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[50px] pointer-events-none" />
      <h3 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2">
        <Globe className="w-5 h-5 text-primary" />
        Website Modules
      </h3>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <Badge className="bg-primary/10 text-primary border-none font-black text-[8px] uppercase tracking-widest">Active</Badge>
          </div>
          <h4 className="font-black text-sm uppercase tracking-wider mb-1">Testimonials</h4>
          <p className="text-[10px] text-muted-foreground font-medium">Manage student reviews and ratings displayed on the homepage.</p>
          <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Manage Reviews →</Button>
        </div>

        <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Camera className="w-5 h-5" />
            </div>
            <Badge className="bg-primary/10 text-primary border-none font-black text-[8px] uppercase tracking-widest">Syncing</Badge>
          </div>
          <h4 className="font-black text-sm uppercase tracking-wider mb-1">Insta Updates</h4>
          <p className="text-[10px] text-muted-foreground font-medium">Configure Instagram API integration for the live updates gallery.</p>
          <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Configure API →</Button>
        </div>

        <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ImageIcon className="w-5 h-5" />
            </div>
            <Badge className="bg-muted text-muted-foreground border-none font-black text-[8px] uppercase tracking-widest">Drafts</Badge>
          </div>
          <h4 className="font-black text-sm uppercase tracking-wider mb-1">Hero Banners</h4>
          <p className="text-[10px] text-muted-foreground font-medium">Update the primary carousel images and call-to-actions.</p>
          <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Edit Banners →</Button>
        </div>

        <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Contact2 className="w-5 h-5" />
            </div>
            <Badge className="bg-primary/10 text-primary border-none font-black text-[8px] uppercase tracking-widest">Active</Badge>
          </div>
          <h4 className="font-black text-sm uppercase tracking-wider mb-1">Contact Info</h4>
          <p className="text-[10px] text-muted-foreground font-medium">Update global phone numbers, emails, and physical addresses.</p>
          <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Update Info →</Button>
        </div>
      </div>
    </div>
  );
};

export default WebsiteModulesCard;
