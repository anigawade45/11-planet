import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ProjectService } from '@/features/projects/services/projectService';

import CustomProjectsStepProgress from './CustomProjectsStepProgress';
import CustomProjectsFormStep1 from './CustomProjectsFormStep1';
import CustomProjectsFormStep2 from './CustomProjectsFormStep2';
import CustomProjectsFormStep3 from './CustomProjectsFormStep3';

const CustomProjectsForm = ({ initialFormData }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [documentFile, setDocumentFile] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) setDocumentFile(e.target.files[0]);
  };

  const validateStep = (currentStep) => {
    if (currentStep === 1) {
      if (!formData.student1Name || !formData.student1Email || !formData.student1Contact) {
        toast.error('Please fill in all Student 1 details.'); return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.student2Name || !formData.student2Email || !formData.student2Contact) {
        toast.error('Please fill in all Student 2 details.'); return false;
      }
      if (formData.student1Name.trim().toLowerCase() === formData.student2Name.trim().toLowerCase()) {
        toast.error('Student 1 and Student 2 cannot have the same name.'); return false;
      }
      if (formData.student1Email.trim().toLowerCase() === formData.student2Email.trim().toLowerCase()) {
        toast.error('Student 1 and Student 2 cannot have the same email.'); return false;
      }
      if (formData.student1Contact.trim() === formData.student2Contact.trim()) {
        toast.error('Student 1 and Student 2 cannot have the same contact number.'); return false;
      }
    }
    return true;
  };

  const handleStepClick = (num) => {
    if (num < step) { setStep(num); return; }
    for (let s = step; s < num; s++) { if (!validateStep(s)) return; }
    setStep(num);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const required = ['projectName', 'student1Name', 'student1Email', 'student1Contact', 'student2Name', 'student2Email', 'student2Contact', 'domain', 'projectIdea'];
    if (required.some(f => !formData[f]) || !documentFile) {
      toast.error('Please fill in all required fields and upload the outline document.'); return;
    }
    if (formData.student1Name.trim().toLowerCase() === formData.student2Name.trim().toLowerCase()) { toast.error('Students cannot have the same name.'); return; }
    if (formData.student1Email.trim().toLowerCase() === formData.student2Email.trim().toLowerCase()) { toast.error('Students cannot have the same email.'); return; }
    if (formData.student1Contact.trim() === formData.student2Contact.trim()) { toast.error('Students cannot have the same contact.'); return; }

    setLoading(true);
    try {
      const submitData = new FormData();
      Object.entries(formData).forEach(([k, v]) => submitData.append(k, v));
      submitData.append('document', documentFile);
      await ProjectService.submitCustomProjectInquiry(submitData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Custom project inquiry submitted! Our team will contact you shortly.');
      setFormData(prev => ({ ...prev, projectName: '', student2Name: '', student2Email: '', student2Contact: '', domain: '', techStack: '', projectIdea: '' }));
      setDocumentFile(null);
      setStep(1);
      const fi = document.getElementById('cp-document-upload');
      if (fi) fi.value = '';
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-12 pt-8 max-w-4xl mx-auto" aria-labelledby="custom-projects-form-heading">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h2 id="custom-projects-form-heading" className="text-3xl md:text-5xl font-black tracking-tight text-foreground">Request Custom Project Guidance</h2>
        <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
          Have a specialized mechatronics project, hardware solution, or cloud application you want to build? Submit your detailed specs. Our technical engineers will audit your request and map out an implementation framework.
        </p>
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="p-8 md:p-10 rounded-[2.5rem] bg-card border border-border shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <CustomProjectsStepProgress step={step} onStepClick={handleStepClick} />
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <AnimatePresence mode="wait">
            {step === 1 && <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}><CustomProjectsFormStep1 formData={formData} onInputChange={handleInputChange} /></motion.div>}
            {step === 2 && <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}><CustomProjectsFormStep2 formData={formData} onInputChange={handleInputChange} /></motion.div>}
            {step === 3 && <motion.div key="step3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}><CustomProjectsFormStep3 formData={formData} documentFile={documentFile} onInputChange={handleInputChange} onFileChange={handleFileChange} /></motion.div>}
          </AnimatePresence>
          <div className="flex items-center justify-between gap-4 pt-6">
            {step > 1 ? (
              <Button id="custom-project-back" type="button" variant="outline" onClick={() => setStep(p => p - 1)} className="h-12 px-6 border-border rounded-xl font-bold text-xs uppercase tracking-wider text-muted-foreground hover:bg-muted/50">Back</Button>
            ) : <div />}
            {step < 3 ? (
              <Button id="custom-project-next" type="button" onClick={() => { if (validateStep(step)) setStep(p => p + 1); }} className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs uppercase tracking-widest rounded-xl">Next Step</Button>
            ) : (
              <Button id="custom-project-submit" type="submit" disabled={loading} className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xs uppercase tracking-widest rounded-xl shadow-lg active:scale-[0.98]">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : <span className="flex items-center gap-2">Submit Inquiry <Send size={14} /></span>}
              </Button>
            )}
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default CustomProjectsForm;
