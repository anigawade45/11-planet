import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Upload, 
  Briefcase, 
  User, 
  DollarSign,
  CalendarDays
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import StarField from "@/components/shared/StarField";
import { toast } from "sonner";
import api from "@/lib/api";
import { servicesData } from '@/features/services/data/servicesData';

const ServiceInquiry = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientContact: "",
    companyName: "",
    serviceId: "",
    serviceTitle: "",
    budgetRange: "",
    timeline: "",
    projectBrief: ""
  });
  
  const [documentFile, setDocumentFile] = useState(null);

  // Autofill form details if user is signed in & detect URL query parameters
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        clientName: user.fullName || "",
        clientEmail: user.primaryEmailAddress?.emailAddress || ""
      }));
    }
  }, [user]);

  // Set the service from the URL query parameter (e.g. ?service=web-development)
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (serviceParam) {
      const match = servicesData.find(s => s.id === serviceParam);
      if (match) {
        setFormData(prev => ({
          ...prev,
          serviceId: match.id,
          serviceTitle: match.title
        }));
      }
    }
  }, [searchParams]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceSelect = (value) => {
    const selected = servicesData.find(s => s.id === value);
    setFormData(prev => ({
      ...prev,
      serviceId: value,
      serviceTitle: selected ? selected.title : ""
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size exceeds 5MB limit.");
        return;
      }
      setDocumentFile(file);
    }
  };

  const validateStep = (currentStep) => {
    if (currentStep === 1) {
      if (!formData.clientName || !formData.clientEmail || !formData.clientContact) {
        toast.error("Please fill in all contact details (Name, Email, and Contact Number).");
        return false;
      }
      // Simple Email Regex check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.clientEmail)) {
        toast.error("Please enter a valid email address.");
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.serviceId) {
        toast.error("Please select the service you are interested in.");
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.clientName || 
      !formData.clientEmail || 
      !formData.clientContact || 
      !formData.serviceId || 
      !formData.serviceTitle || 
      !formData.projectBrief
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      submitData.append("clientName", formData.clientName);
      submitData.append("clientEmail", formData.clientEmail);
      submitData.append("clientContact", formData.clientContact);
      submitData.append("companyName", formData.companyName);
      submitData.append("serviceId", formData.serviceId);
      submitData.append("serviceTitle", formData.serviceTitle);
      submitData.append("budgetRange", formData.budgetRange);
      submitData.append("timeline", formData.timeline);
      submitData.append("projectBrief", formData.projectBrief);
      
      if (documentFile) {
        submitData.append("document", documentFile);
      }

      await api.post("/service-inquiries/inquiry", submitData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      toast.success("Service inquiry submitted successfully! Our engineering team will review it and contact you shortly.");
      
      // Reset form
      setFormData({
        clientName: user?.fullName || "",
        clientEmail: user?.primaryEmailAddress?.emailAddress || "",
        clientContact: "",
        companyName: "",
        serviceId: "",
        serviceTitle: "",
        budgetRange: "",
        timeline: "",
        projectBrief: ""
      });
      setDocumentFile(null);
      setStep(1);
      
      const fileInput = document.getElementById("document-upload-input");
      if (fileInput) fileInput.value = "";
      
      // Redirect to home or services page after short delay
      setTimeout(() => {
        navigate("/services");
      }, 2000);

    } catch (err) {
      console.error("Service inquiry submission failed:", err);
      toast.error(err.response?.data?.message || "Failed to submit service inquiry. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground pt-24 pb-20">
      <StarField />
      
      {/* Ambient Radial Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-primary/10 blur-[100px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-neon-cyan/5 blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        
        {/* 1. HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto space-y-6 pt-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" /> Professional Services
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-none text-foreground"
          >
            Let's Scope Your Production Project
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-3xl mx-auto"
          >
            Tell us about your requirements, timeline, and budget. Our senior architects and engineering leads will review your brief to prepare a detailed timeline and cost quote.
          </motion.p>
        </section>

        {/* 2. INQUIRY FORM */}
        <section className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-border shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            {/* Step Progress Bar */}
            <div className="flex items-center justify-between mb-10 max-w-md mx-auto relative">
              <div className="absolute left-5 right-5 top-[20px] -translate-y-1/2 h-0.5 z-0">
                <div className="w-full h-full bg-border relative">
                  <div 
                    className="absolute left-0 top-0 h-full bg-primary transition-all duration-500" 
                    style={{ width: `${((step - 1) / 2) * 100}%` }}
                  />
                </div>
              </div>

              {[1, 2, 3].map((num) => {
                const label = num === 1 ? "Client" : num === 2 ? "Service" : "Brief";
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
                
                {/* STEP 1: Contact Details */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2 flex items-center gap-2">
                        <User className="w-4 h-4" /> <span>Contact Information</span>
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
                          <Input 
                            name="clientName"
                            placeholder="Enter your name" 
                            value={formData.clientName}
                            onChange={handleInputChange}
                            required
                            className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
                          <Input 
                            name="clientEmail"
                            type="email"
                            placeholder="client@company.com" 
                            value={formData.clientEmail}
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
                            name="clientContact"
                            type="tel"
                            placeholder="e.g. +91 98765 43210" 
                            value={formData.clientContact}
                            onChange={handleInputChange}
                            required
                            className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Company / Organization (Optional)</Label>
                          <Input 
                            name="companyName"
                            placeholder="Enter company name" 
                            value={formData.companyName}
                            onChange={handleInputChange}
                            className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Service & Scope Selection */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2 flex items-center gap-2">
                        <Briefcase className="w-4 h-4" /> <span>Service Specifications</span>
                      </h3>

                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Select Service Needed</Label>
                        <Select 
                          value={formData.serviceId} 
                          onValueChange={handleServiceSelect}
                        >
                          <SelectTrigger className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground border">
                            <SelectValue placeholder="Choose a service category..." />
                          </SelectTrigger>
                          <SelectContent className="bg-card border border-border">
                            {servicesData.map(s => (
                              <SelectItem key={s.id} value={s.id}>
                                {s.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                            <DollarSign className="w-3.5 h-3.5" /> Budget Estimate
                          </Label>
                          <Select 
                            value={formData.budgetRange} 
                            onValueChange={(val) => handleSelectChange("budgetRange", val)}
                          >
                            <SelectTrigger className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground border">
                              <SelectValue placeholder="Select budget bracket..." />
                            </SelectTrigger>
                            <SelectContent className="bg-card border border-border">
                              <SelectItem value="Below ₹25,000">Below ₹25,000</SelectItem>
                              <SelectItem value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</SelectItem>
                              <SelectItem value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</SelectItem>
                              <SelectItem value="₹1,00,000 - ₹3,00,000">₹1,00,000 - ₹3,00,000</SelectItem>
                              <SelectItem value="Above ₹3,00,000">Above ₹3,00,000</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                            <CalendarDays className="w-3.5 h-3.5" /> Expected Timeline
                          </Label>
                          <Select 
                            value={formData.timeline} 
                            onValueChange={(val) => handleSelectChange("timeline", val)}
                          >
                            <SelectTrigger className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground border">
                              <SelectValue placeholder="Select timeline..." />
                            </SelectTrigger>
                            <SelectContent className="bg-card border border-border">
                              <SelectItem value="Less than 1 month">Less than 1 month</SelectItem>
                              <SelectItem value="1 to 3 months">1 to 3 months</SelectItem>
                              <SelectItem value="3 to 6 months">3 to 6 months</SelectItem>
                              <SelectItem value="Flexible">Flexible / On-going</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Project Brief & Reference File */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> <span>Requirements Details</span>
                      </h3>

                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explain your project requirements</Label>
                        <Textarea 
                          name="projectBrief"
                          placeholder="Please describe the features, targets, goals, and mechanical or coding specifications for the service you require..." 
                          value={formData.projectBrief}
                          onChange={handleInputChange}
                          required
                          className="min-h-[160px] bg-background border-border rounded-xl p-4 focus:border-primary/50 resize-none leading-relaxed text-foreground"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Upload Reference Document / Wireframes (Optional)</Label>
                        <div className="flex items-center justify-center w-full">
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer bg-background hover:bg-muted/30 transition-all">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                              <Upload className="w-8 h-8 text-primary mb-2" />
                              <p className="text-sm text-foreground font-semibold truncate max-w-full">
                                {documentFile ? documentFile.name : "Click to select a document"}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX, ZIP or image files up to 5MB</p>
                            </div>
                            <input 
                              id="document-upload-input"
                              type="file" 
                              accept=".pdf,.doc,.docx,.zip,.png,.jpg,.jpeg"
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

              {/* Navigation Controls */}
              <div className="flex items-center justify-between gap-4 pt-6 border-t border-border/50">
                {step > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(prev => prev - 1)}
                    className="h-12 px-6 border border-border rounded-xl font-bold text-xs uppercase tracking-wider text-muted-foreground hover:bg-muted/50"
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
        </section>
      </div>
    </div>
  );
};

export default ServiceInquiry;
