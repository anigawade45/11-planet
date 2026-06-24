import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Send, Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const ResearchInquiryForm = ({ formData, documentFile, loading, onInputChange, onFileChange, onSubmit }) => (
  <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8" aria-labelledby="research-form-heading">
    <div className="lg:col-span-5 space-y-8">
      <div className="space-y-4">
        <h2 id="research-form-heading" className="text-3xl md:text-5xl font-black tracking-tight text-foreground">Request Research Guidance</h2>
        <p className="text-muted-foreground leading-relaxed">
          Need guidance for your college project or paper publication? Submit your topic or area of interest. Our team of PhD advisors and tech mentors will review it and coordinate a 1-on-1 feedback session.
        </p>
      </div>
    </div>
    <div className="lg:col-span-7">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-border shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="research-fullName" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
              <Input id="research-fullName" name="fullName" placeholder="Enter your name" value={formData.fullName} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="research-email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
              <Input id="research-email" name="email" type="email" placeholder="you@domain.com" value={formData.email} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="research-contactNo" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Contact Number</Label>
              <Input id="research-contactNo" name="contactNo" type="tel" placeholder="e.g. +91 98765 43210" value={formData.contactNo} onChange={onInputChange} className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="research-domain" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Domain Group</Label>
              <Input id="research-domain" name="domain" placeholder="e.g. Software, Hardware, AI/ML" value={formData.domain} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="research-researchTopic" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Proposed Topic / Title</Label>
            <Input id="research-researchTopic" name="researchTopic" placeholder="e.g. Real-Time ML object detection on low-power devices" value={formData.researchTopic} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="research-message" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explain your idea or requirement</Label>
            <Textarea id="research-message" name="message" placeholder="Provide details on what you need help with..." value={formData.message} onChange={onInputChange} required aria-required="true" className="min-h-[140px] bg-background border-border rounded-xl p-4 focus:border-primary/50 resize-none leading-relaxed text-foreground" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="research-document-upload" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Required Document / Project Outline</Label>
            <label htmlFor="research-document-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer bg-background hover:bg-muted/30 transition-all">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                <Upload className="w-8 h-8 text-primary mb-2" aria-hidden="true" />
                <p className="text-sm text-foreground font-semibold truncate max-w-full">{documentFile ? documentFile.name : 'Click to upload document'}</p>
                <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX up to 5MB (Mandatory)</p>
              </div>
              <input id="research-document-upload" type="file" accept=".pdf,.doc,.docx" required aria-required="true" className="hidden" onChange={onFileChange} />
            </label>
          </div>
          <Button id="research-submit-button" type="submit" disabled={loading} aria-label="Send research inquiry" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all active:scale-[0.98]">
            {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" aria-hidden="true" /> : <span className="flex items-center justify-center gap-2">Send Request <Send size={14} aria-hidden="true" /></span>}
          </Button>
        </form>
      </motion.div>
    </div>
  </section>
);

export default ResearchInquiryForm;
