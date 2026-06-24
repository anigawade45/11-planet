import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import StarField from "@/components/shared/StarField";
import { toast } from "sonner";
import { ServiceInquiryService } from "@/features/services/services/serviceInquiryService";
import { servicesData } from '@/features/services/data/servicesData';
import useSEO from "@/hooks/useSEO";

// Import split inquiry step components
import InquiryStepProgress from "@/features/services/components/inquiry/InquiryStepProgress";
import InquiryContactForm from "@/features/services/components/inquiry/InquiryContactForm";
import InquiryServiceForm from "@/features/services/components/inquiry/InquiryServiceForm";
import InquiryBriefForm from "@/features/services/components/inquiry/InquiryBriefForm";

const ServiceInquiry = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  useSEO(
    'Request Project Scope',
    'Submit your software, hardware, or marketing requirements to 11-Planet. Our team of senior architects will design an implementation roadmap and provide a quote.'
  );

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

      await ServiceInquiryService.submitServiceInquiry(submitData, {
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
    <motion.main
      className="relative min-h-screen bg-background overflow-hidden text-foreground pt-24 pb-20"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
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
            <InquiryStepProgress 
              step={step} 
              setStep={setStep} 
              validateStep={validateStep} 
            />

            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <InquiryContactForm 
                    formData={formData} 
                    handleInputChange={handleInputChange} 
                  />
                )}

                {step === 2 && (
                  <InquiryServiceForm 
                    formData={formData} 
                    handleServiceSelect={handleServiceSelect} 
                    handleSelectChange={handleSelectChange} 
                  />
                )}

                {step === 3 && (
                  <InquiryBriefForm 
                    formData={formData} 
                    handleInputChange={handleInputChange} 
                    documentFile={documentFile} 
                    handleFileChange={handleFileChange} 
                  />
                )}
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between gap-4 pt-6 border-t border-border/50">
                {step > 1 ? (
                  <Button
                    id="service-inquiry-back"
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
                    id="service-inquiry-next"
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
                    id="service-inquiry-submit"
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
    </motion.main>
  );
};

export default ServiceInquiry;
