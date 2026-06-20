import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { 
  Sparkles, 
  Cpu, 
  Layers, 
  Send, 
  CheckCircle,
  Loader2,
  Upload,
  Wrench,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import StarField from "@/components/shared/StarField";
import { toast } from "sonner";
import api from "@/lib/api";

const CustomProjects = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    projectName: "",
    student1Name: "",
    student1Email: "",
    student1Contact: "",
    student2Name: "",
    student2Email: "",
    student2Contact: "",
    domain: "",
    techStack: "",
    projectIdea: ""
  });
  const [documentFile, setDocumentFile] = useState(null);

  // Autofill form details if user is signed in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        student1Name: user.fullName || "",
        student1Email: user.primaryEmailAddress?.emailAddress || ""
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setDocumentFile(e.target.files[0]);
    }
  };

  const validateStep = (currentStep) => {
    if (currentStep === 1) {
      if (!formData.student1Name || !formData.student1Email || !formData.student1Contact) {
        toast.error("Please fill in all Student 1 details (Name, Email, and Contact Number).");
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.student2Name || !formData.student2Email || !formData.student2Contact) {
        toast.error("Please fill in all Student 2 details (Name, Email, and Contact Number).");
        return false;
      }
      if (formData.student1Name.trim().toLowerCase() === formData.student2Name.trim().toLowerCase()) {
        toast.error("Student 1 and Student 2 cannot have the same name.");
        return false;
      }
      if (formData.student1Email.trim().toLowerCase() === formData.student2Email.trim().toLowerCase()) {
        toast.error("Student 1 and Student 2 cannot have the same email address.");
        return false;
      }
      if (formData.student1Contact.trim() === formData.student2Contact.trim()) {
        toast.error("Student 1 and Student 2 cannot have the same contact number.");
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.projectName ||
      !formData.student1Name || 
      !formData.student1Email || 
      !formData.student1Contact || 
      !formData.student2Name || 
      !formData.student2Email || 
      !formData.student2Contact || 
      !formData.domain || 
      !formData.projectIdea || 
      !documentFile
    ) {
      toast.error("Please fill in all required fields and upload the required outline document.");
      return;
    }

    if (formData.student1Name.trim().toLowerCase() === formData.student2Name.trim().toLowerCase()) {
      toast.error("Student 1 and Student 2 cannot have the same name.");
      return;
    }
    if (formData.student1Email.trim().toLowerCase() === formData.student2Email.trim().toLowerCase()) {
      toast.error("Student 1 and Student 2 cannot have the same email address.");
      return;
    }
    if (formData.student1Contact.trim() === formData.student2Contact.trim()) {
      toast.error("Student 1 and Student 2 cannot have the same contact number.");
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      submitData.append("projectName", formData.projectName);
      submitData.append("student1Name", formData.student1Name);
      submitData.append("student1Email", formData.student1Email);
      submitData.append("student1Contact", formData.student1Contact);
      submitData.append("student2Name", formData.student2Name);
      submitData.append("student2Email", formData.student2Email);
      submitData.append("student2Contact", formData.student2Contact);
      submitData.append("domain", formData.domain);
      submitData.append("techStack", formData.techStack);
      submitData.append("projectIdea", formData.projectIdea);
      submitData.append("document", documentFile);

      await api.post("/custom-projects/inquiry", submitData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      toast.success("Custom project inquiry submitted successfully! Our engineering team will contact you shortly.");
      setFormData(prev => ({
        ...prev,
        projectName: "",
        student2Name: "",
        student2Email: "",
        student2Contact: "",
        domain: "",
        techStack: "",
        projectIdea: ""
      }));
      setDocumentFile(null);
      setStep(1);
      const fileInput = document.getElementById("document-upload-input");
      if (fileInput) fileInput.value = "";
    } catch (err) {
      console.error("Custom project inquiry submission failed:", err);
      toast.error(err.response?.data?.message || "Failed to submit custom project inquiry. Please try again later.");
    } finally {
      setLoading(false);
    }

  };

  const stages = [
    {
      num: "01",
      title: "Blueprint & Requirements",
      desc: "Define your technical requirements, select hardware/software stacks, sketch blueprints, and estimate timeline and component costs."
    },
    {
      num: "02",
      title: "Circuit & Architecture Design",
      desc: "Simulate circuits, lay out professional PCBs, and design robust system/software architectures to lay a solid prototype foundation."
    },
    {
      num: "03",
      title: "Hardware Assembly & Coding",
      desc: "Assemble hardware models and write highly optimized codebase solutions for microcontrollers, embedded devices, or cloud platforms."
    },
    {
      num: "04",
      title: "System Integration & QA",
      desc: "Merge hardware elements with companion web or mobile apps, running rigorous stress tests and safety audits to identify bugs."
    },
    {
      num: "05",
      title: "Handover & Support",
      desc: "Deploy files, schematics, and complete source code to your repository, complemented by full setup manuals and run tutorials."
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
            <Sparkles className="h-3.5 w-3.5" /> Custom Project Development
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-none text-foreground"
          >
            Bring Your Unique Product Ideas to Life
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-3xl mx-auto"
          >
            Whether it is an industrial prototype, a custom mechatronics setup, an AI/ML application, or a full-stack software system, we provide expert engineering mentorship and hardware-software integration blueprints.
          </motion.p>
        </section>

        {/* 2. THREE PILLARS MENTORSHIP */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Wrench className="w-8 h-8 text-primary" />,
              title: "Tailored Engineering",
              desc: "Build products designed exactly around your performance criteria, sensor layouts, electrical limits, and data formats."
            },
            {
              icon: <Cpu className="w-8 h-8 text-neon-cyan" />,
              title: "Hardware & Software Integration",
              desc: "Get comprehensive assistance linking microcontrollers (Arduino, ESP32, STM32) with databases, web dashboards, or mobile apps."
            },
            {
              icon: <Settings className="w-8 h-8 text-indigo-400" />,
              title: "Testing & Deployment Support",
              desc: "Receive step-by-step guidance on hardware troubleshooting, communications protocol configurations, and cloud deployment guides."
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

        {/* 3. DEVELOPMENT ROADMAP */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">Development Stages</h2>
            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl mx-auto">
              Our structured approach to taking your custom design requirements to a fully verified prototype.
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

        {/* 4. CUSTOM PROJECT INQUIRY FORM */}
        <section className="space-y-12 pt-8 max-w-4xl mx-auto">
          
          {/* Form Header Area (centered on top of the form) */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">Request Custom Project Guidance</h2>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              Have a specialized mechatronics project, hardware solution, or cloud application you want to build? Submit your detailed specs, components lists, or draft ideas. Our technical engineers will audit your request and map out an implementation framework.
            </p>
          </div>

          {/* Form Container */}
          <div className="w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-border shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
              
              {/* Step Progress Bar */}
              <div className="flex items-center justify-between mb-10 max-w-md mx-auto relative">
                {/* Connector Line Container */}
                <div className="absolute left-5 right-5 top-[20px] -translate-y-1/2 h-0.5 z-0">
                  <div className="w-full h-full bg-border relative">
                    <div 
                      className="absolute left-0 top-0 h-full bg-primary transition-all duration-500" 
                      style={{ width: `${((step - 1) / 2) * 100}%` }}
                    />
                  </div>
                </div>

                {[1, 2, 3].map((num) => {
                  const label = num === 1 ? "Lead" : num === 2 ? "Partner" : "Project";
                  const active = step >= num;
                  const current = step === num;
                  return (
                    <div key={num} className="flex flex-col items-center relative z-10">
                      <button
                        type="button"
                        onClick={() => {
                          if (num < step) {
                            setStep(num);
                          } else if (num > step) {
                            // Validate all steps from current step up to target step
                            for (let s = step; s < num; s++) {
                              if (!validateStep(s)) return;
                            }
                            setStep(num);
                          }
                        }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-500 ${
                          current 
                            ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20 scale-110" 
                            : active 
                              ? "bg-primary/20 border-primary text-primary" 
                              : "bg-background border-border text-muted-foreground"
                        }`}
                      >
                        {num}
                      </button>
                      <span className={`text-[10px] uppercase font-bold tracking-wider mt-2 transition-colors duration-500 ${
                        active ? "text-primary" : "text-muted-foreground"
                      }`}>
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Section 1: Student 1 Details */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2">Student 1 Details (Lead Partner)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
                            <Input 
                              name="student1Name"
                              placeholder="Enter lead student name" 
                              value={formData.student1Name}
                              onChange={handleInputChange}
                              required
                              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
                            <Input 
                              name="student1Email"
                              type="email"
                              placeholder="student1@domain.com" 
                              value={formData.student1Email}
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
                              name="student1Contact"
                              type="tel"
                              placeholder="e.g. +91 98765 43210" 
                              value={formData.student1Contact}
                              onChange={handleInputChange}
                              required
                              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Domain Group</Label>
                            <Input 
                              name="domain"
                              placeholder="e.g. IoT, Web Dev, Mechatronics" 
                              value={formData.domain}
                              onChange={handleInputChange}
                              required
                              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Section 2: Student 2 Details */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2">Student 2 Details (Partner)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
                            <Input 
                              name="student2Name"
                              placeholder="Enter partner name" 
                              value={formData.student2Name}
                              onChange={handleInputChange}
                              required
                              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
                            <Input 
                              name="student2Email"
                              type="email"
                              placeholder="student2@domain.com" 
                              value={formData.student2Email}
                              onChange={handleInputChange}
                              required
                              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Contact Number</Label>
                          <Input 
                            name="student2Contact"
                            type="tel"
                            placeholder="e.g. +91 98765 43211" 
                            value={formData.student2Contact}
                            onChange={handleInputChange}
                            required
                            className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Section 3: Project Specifications */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2">Project Specifications</h3>
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Project Name</Label>
                          <Input 
                            name="projectName"
                            placeholder="Enter a descriptive project name" 
                            value={formData.projectName}
                            onChange={handleInputChange}
                            required
                            className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tech Stack (Optional)</Label>
                          <Input 
                            name="techStack"
                            placeholder="e.g. Arduino, ESP32, React, Node.js" 
                            value={formData.techStack}
                            onChange={handleInputChange}
                            className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explain your project idea & requirements</Label>
                          <Textarea 
                            name="projectIdea"
                            placeholder="Provide detailed specs of your project idea (e.g. key functionalities, target outcomes, necessary sensors, etc.)..." 
                            value={formData.projectIdea}
                            onChange={handleInputChange}
                            required
                            className="min-h-[140px] bg-background border-border rounded-xl p-4 focus:border-primary/50 resize-none leading-relaxed text-foreground"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Project Outline / Proposal Document</Label>
                          <div className="flex items-center justify-center w-full">
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer bg-background hover:bg-muted/30 transition-all">
                              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                                <Upload className="w-8 h-8 text-primary mb-2" />
                                <p className="text-sm text-foreground font-semibold truncate max-w-full">
                                  {documentFile ? documentFile.name : "Click to upload document"}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX up to 5MB (Mandatory)</p>
                              </div>
                              <input 
                                id="document-upload-input"
                                type="file" 
                                accept=".pdf,.doc,.docx"
                                required 
                                className="hidden" 
                                onChange={handleFileChange} 
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between gap-4 pt-6">
                  {step > 1 ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(prev => prev - 1)}
                      className="h-12 px-6 border-border rounded-xl font-bold text-xs uppercase tracking-wider text-muted-foreground hover:bg-muted/50"
                    >
                      Back
                    </Button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <Button
                      type="button"
                      onClick={() => {
                        if (validateStep(step)) {
                          setStep(prev => prev + 1);
                        }
                      }}
                      className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs uppercase tracking-widest rounded-xl transition-all"
                    >
                      Next Step
                    </Button>
                  ) : (
                    <Button 
                      type="submit"
                      disabled={loading}
                      className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-[0.98]"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          Submit Inquiry <Send size={14} />
                        </span>
                      )}
                    </Button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default CustomProjects;
