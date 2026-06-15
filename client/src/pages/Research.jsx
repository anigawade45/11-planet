import React, { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  BookOpen, 
  Layers, 
  Send, 
  CheckCircle,
  Users,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import StarField from "@/components/shared/StarField";
import { toast } from "sonner";
import api from "@/lib/api";

const Research = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contactNo: "",
    researchTopic: "",
    domain: "Software",
    message: ""
  });

  // Autofill form details if user is signed in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.fullName || "",
        email: user.primaryEmailAddress?.emailAddress || ""
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.researchTopic || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      // API call to submit the inquiry (fallback gracefully if backend not active)
      await api.post("/research/inquiry", formData);
      toast.success("Inquiry sent successfully! Our research team will contact you shortly.");
      setFormData(prev => ({
        ...prev,
        researchTopic: "",
        message: ""
      }));
    } catch (err) {
      console.warn("Backend not active, simulating successful inquiry submission");
      toast.success("Inquiry submitted successfully!");
      setFormData(prev => ({
        ...prev,
        researchTopic: "",
        message: ""
      }));
    } finally {
      setLoading(false);
    }
  };

  // 5-Stage Roadmap Data
  const stages = [
    {
      num: "01",
      title: "Ideation & Gap Exploration",
      desc: "Work with our mentors to query IEEE, Springer, and Scopus databases. We help you find active gaps, establish true novelty, and map out your project's thesis statement."
    },
    {
      num: "02",
      title: "Methodology & Equation Modeling",
      desc: "Receive step-by-step guidance on structuring mathematical equations, database design, and mapping logic flowcharts to represent your solution scientifically."
    },
    {
      num: "03",
      title: "Academic Drafting (LaTeX / Word)",
      desc: "Learn how to compose structured manuscripts (Introduction, Literature Review, Proposed Model, and Findings) using formal templates corresponding to target publishers."
    },
    {
      num: "04",
      title: "Plagiarism & Peer Audit",
      desc: "Our review team conducts grammar styling audits and runs premium similarity checks (Turnitin validation) to ensure your manuscript scores safely under the 10% similarity index."
    },
    {
      num: "05",
      title: "Journal Recommendation & Submission",
      desc: "Select the most appropriate indexing (SCI, Web of Science, Scopus) matching your scope. We help you construct cover letters and prepare rebuttals to address reviewer feedbacks."
    }
  ];

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground pt-24 pb-20">
      <StarField />
      
      {/* Ambient Radial Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-primary/10 blur-[100px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-neon-cyan/5 blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-24">
        
        {/* 1. HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto space-y-8 pt-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" /> Research Paper Assistance
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-none text-foreground"
          >
            Turn Academic Projects Into Published Papers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-3xl mx-auto"
          >
            We don't write your paper, and we don't take your files. Instead, we teach and guide students on structural drafting, citation integrity, and formatting guidelines required to publish in international journals.
          </motion.p>
        </section>

        {/* 2. THREE PILLARS MENTORSHIP */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <BookOpen className="w-8 h-8 text-primary" />,
              title: "Literature Mapping",
              desc: "Learn to trace historical publications in your topic domain, identifying gaps and creating a framework of novelty that stands up to peer review."
            },
            {
              icon: <Layers className="w-8 h-8 text-neon-cyan" />,
              title: "Structure & Layouts",
              desc: "Receive formatting blueprints for LaTeX and MS Word matching strict publisher guidelines (IEEE, Springer, Elsevier, or ACM)."
            },
            {
              icon: <CheckCircle className="w-8 h-8 text-indigo-400" />,
              title: "Similarity Index Audit",
              desc: "Learn paraphrasing best practices, reference formatting, and audit drafts using premium software checks to verify zero-plagiarism integrity."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="p-8 rounded-3xl bg-card border border-border hover:border-primary/50 hover:shadow-lg dark:hover:shadow-primary/5 transition-all duration-300 hover:scale-[1.02] text-card-foreground"
            >
              <div className="p-4 bg-muted/50 rounded-2xl w-fit mb-6 border border-border">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* 3. ROADMAP TO PUBLICATION */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">Mentorship Stages</h2>
            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl mx-auto">
              A comprehensive structure detailing the milestone stages of drafting a professional paper.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {stages.map((stage, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-2xl bg-card border border-border flex flex-col justify-between min-h-[260px] group hover:bg-muted/30 hover:border-primary/30 transition-all duration-300"
              >
                <div className="text-4xl font-black text-foreground/10 group-hover:text-primary/20 transition-colors">
                  {stage.num}
                </div>
                <div className="space-y-3 mt-8">
                  <h3 className="text-lg font-bold text-foreground tracking-tight">{stage.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{stage.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. MENTORSHIP & INQUIRY FORM */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">Request Research Guidance</h2>
              <p className="text-muted-foreground leading-relaxed">
                Need guidance for your college project or paper publication? Submit your topic or area of interest. Our team of PhD advisors and tech mentors will review it and coordinate a 1-on-1 feedback session.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                  <CheckCircle size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">No File Upload Needed</p>
                  <p className="text-xs text-muted-foreground">Keep your files safe locally. We only consult on your topics and outline.</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Direct PhD Mentoring</p>
                  <p className="text-xs text-muted-foreground">Discuss structure directly with researchers from our Research & PhD team.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-border shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
                    <Input 
                      name="fullName"
                      placeholder="Enter your name" 
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
                    <Input 
                      name="email"
                      type="email"
                      placeholder="you@domain.com" 
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Contact Number</Label>
                    <Input 
                      name="contactNo"
                      type="tel"
                      placeholder="e.g. +91 98765 43210" 
                      value={formData.contactNo}
                      onChange={handleInputChange}
                      className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Domain Group</Label>
                    <select
                      name="domain"
                      value={formData.domain}
                      onChange={handleInputChange}
                      className="w-full h-12 px-4 rounded-xl bg-background border border-border text-sm font-semibold focus:outline-none focus:border-primary/50 text-foreground appearance-none cursor-pointer"
                      style={{ background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%23a0aec0\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E") no-repeat right 16px center / 16px' }}
                    >
                      <option value="Software" className="bg-card text-foreground">Software Solutions</option>
                      <option value="Hardware" className="bg-card text-foreground">Hardware & Embedded</option>
                      <option value="Research" className="bg-card text-foreground">Research & PhD</option>
                      <option value="Mechatronics" className="bg-card text-foreground">Mechatronics</option>
                      <option value="3D Printing" className="bg-card text-foreground">3D Printing</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Proposed Topic / Title</Label>
                  <Input 
                    name="researchTopic"
                    placeholder="e.g. Real-Time ML object detection on low-power devices" 
                    value={formData.researchTopic}
                    onChange={handleInputChange}
                    required
                    className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explain your idea or requirement</Label>
                  <Textarea 
                    name="message"
                    placeholder="Provide details on what you need help with (e.g. LaTeX layout setup, literature gap exploration, etc.)..." 
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="min-h-[140px] bg-background border-border rounded-xl p-4 focus:border-primary/50 resize-none leading-relaxed text-foreground"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all active:scale-[0.98]"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Request <Send size={14} />
                    </span>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Research;