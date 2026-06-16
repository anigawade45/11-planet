import React, { useState, useEffect, useCallback } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useDropzone } from 'react-dropzone';
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import { Loader2, Image as ImageIcon, X } from 'lucide-react';
import adminApi from '@/lib/adminApi';
import '../../styles/components/InternshipForm.css';

// Simple tag input component
function TagInput({ tags, setTags, placeholder }) {
  const [input, setInput] = useState('');
  const handleKey = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); 
      if (input.trim() && !tags.includes(input.trim())) {
        setTags([...tags, input.trim()]);
        setInput('');
      } else if (tags.includes(input.trim())) {
        toast.error("Tag already exists");
      }
    }
  };
  return (
    <div className='flex flex-wrap gap-2 border border-input rounded-xl p-3 bg-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 transition-all min-h-[50px]'>
      {tags.map((t, i) => (
        <span key={i} className='chip'>
          {t} 
          <button type="button" onClick={() => setTags(tags.filter((_, j) => j !== i))}>×</button>
        </span>
      ))}
      <input 
        className="flex-1 min-w-[120px] bg-transparent outline-none text-slate-900 dark:text-slate-50 text-sm placeholder:text-muted-foreground"
        value={input} 
        onChange={e => setInput(e.target.value)} 
        onKeyDown={handleKey} 
        placeholder={placeholder}
      />
    </div>
  );
}

const InternshipForm = ({ open, onClose, internship = null, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    role: '',
    company: '',
    type: 'Online',
    domain: '',
    duration: '',
    stipend: '',
    maxStudents: '',
    deadline: '',
    description: '',
    skills: [],
    requirements: [],
    whatYouLearn: [],
    posterUrl: null,
    posterFile: null,
    mentor: {
      name: '',
      title: '',
      photoUrl: null,
      photoFile: null
    },
    status: 'Active'
  });

  useEffect(() => {
    if (open) {
      if (internship) {
        setFormData({
          role: internship.role || '',
          company: internship.company || '',
          type: internship.type || 'Online',
          domain: internship.domain || '',
          duration: internship.duration || '',
          stipend: internship.stipend || '',
          maxStudents: internship.maxStudents || '',
          deadline: internship.deadline ? new Date(internship.deadline).toISOString().split('T')[0] : '',
          description: internship.description || '',
          skills: internship.skills || [],
          requirements: internship.requirements || [],
          whatYouLearn: internship.whatYouLearn || [],
          posterUrl: internship.posterUrl || null,
          posterFile: null,
          mentor: {
            name: internship.mentor?.name || '',
            title: internship.mentor?.title || '',
            photoUrl: internship.mentor?.photoUrl || null,
            photoFile: null
          },
          status: internship.status || 'Active'
        });
      } else {
        setFormData({
          role: '', company: '', type: 'Online', domain: '', duration: '', stipend: '',
          maxStudents: '', deadline: '', description: '', skills: [], requirements: [], whatYouLearn: [],
          posterUrl: null, posterFile: null,
          mentor: { name: '', title: '', photoUrl: null, photoFile: null },
          status: 'Active'
        });
      }
    }
  }, [open, internship]);

  // Dropzone setup for Poster
  const onPosterDrop = useCallback(acceptedFiles => {
    if (acceptedFiles?.length > 0) {
      setFormData(prev => ({ 
        ...prev, 
        posterFile: acceptedFiles[0],
        posterUrl: URL.createObjectURL(acceptedFiles[0])
      }));
    }
  }, []);
  const { getRootProps: getPosterProps, getInputProps: getPosterInputProps, isDragActive: isPosterDragActive } = useDropzone({ 
    onDrop: onPosterDrop, accept: { 'image/*': [] }, maxSize: 2 * 1024 * 1024, multiple: false 
  });

  // Dropzone setup for Mentor Photo
  const onMentorPhotoDrop = useCallback(acceptedFiles => {
    if (acceptedFiles?.length > 0) {
      setFormData(prev => ({ 
        ...prev, 
        mentor: {
          ...prev.mentor,
          photoFile: acceptedFiles[0],
          photoUrl: URL.createObjectURL(acceptedFiles[0])
        }
      }));
    }
  }, []);
  const { getRootProps: getMentorProps, getInputProps: getMentorInputProps, isDragActive: isMentorDragActive } = useDropzone({ 
    onDrop: onMentorPhotoDrop, accept: { 'image/*': [] }, maxSize: 2 * 1024 * 1024, multiple: false 
  });

  // Validations
  const isValid = () => {
    if (!formData.role || !formData.company || !formData.type || !formData.domain || !formData.duration || !formData.maxStudents || !formData.deadline) return false;
    if (formData.description.length < 100) return false;
    if (!formData.mentor.name || !formData.mentor.title) return false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid()) return;

    setLoading(true);
    try {
<<<<<<< HEAD
      const payload = {
        title: formData.role,
        company: formData.company,
        type: formData.type,
        category: formData.domain,
        duration: formData.duration,
        stipend: formData.stipend,
        maxStudents: formData.maxStudents,
        description: formData.description,
        skills: formData.skills,
        requirements: formData.requirements,
        whatYouLearn: formData.whatYouLearn,
        thumbnail: formData.posterUrl,
        mentor: {
          name: formData.mentor.name,
          title: formData.mentor.title,
          photo: formData.mentor.photoUrl
        },
        status: formData.status === 'Active' ? 'open' : 'closed'
      };

      let response;
      if (internship) {
        response = await adminApi.patch(`/admin/internships/${internship.id}`, payload);
      } else {
        response = await adminApi.post('/admin/internships', payload);
      }

      if (response.data.success) {
        toast.success(internship ? 'Internship updated successfully!' : 'Internship created successfully!');
        const saved = response.data.internship;
        onSuccess({
          id: saved._id,
          role: saved.title,
          ...saved,
          status: saved.status === 'open' ? 'Active' : 'Closed'
        });
        onClose();
      }
=======
      const form = new FormData();
      form.append('role', formData.role);
      form.append('company', formData.company);
      form.append('type', formData.type);
      form.append('domain', formData.domain);
      form.append('duration', formData.duration);
      if (formData.stipend) form.append('stipend', formData.stipend);
      form.append('maxStudents', formData.maxStudents);
      if (formData.deadline) form.append('deadline', formData.deadline);
      form.append('description', formData.description);
      
      form.append('skills', JSON.stringify(formData.skills));
      form.append('requirements', JSON.stringify(formData.requirements));
      form.append('whatYouLearn', JSON.stringify(formData.whatYouLearn));
      form.append('mentor', JSON.stringify({
        name: formData.mentor.name,
        title: formData.mentor.title,
        photoUrl: (formData.mentor.photoUrl && !formData.mentor.photoFile) ? formData.mentor.photoUrl : undefined
      }));

      if (formData.status) form.append('status', formData.status);

      if (formData.posterUrl && !formData.posterFile) {
        form.append('posterUrl', formData.posterUrl);
      }
      if (formData.posterFile) {
        form.append('posterFile', formData.posterFile);
      }
      if (formData.mentor.photoFile) {
        form.append('mentorPhoto', formData.mentor.photoFile);
      }

      if (internship) {
        const { data } = await adminApi.put(`/internships/${internship._id}`, form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Internship updated successfully!');
        onSuccess(data.data);
      } else {
        const { data } = await adminApi.post('/internships', form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Internship created successfully!');
        onSuccess(data.data);
      }
      onClose();
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
    } catch (error) {
      console.error("Save failed:", error);
      toast.error('Failed to save internship');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-4xl border border-border rounded-xl bg-background text-slate-900 dark:text-slate-50 overflow-y-auto max-h-[90vh]">
        <DialogHeader className="mb-6 mt-2">
          <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {internship ? 'Edit Internship' : 'Create Internship'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {internship ? 'Update the details for this internship.' : 'Fill in the structured data down below to post a new internship.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="internship-form-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Role Title <span className="text-destructive">*</span></label>
              <Input 
                value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} 
                placeholder="e.g. Machine Learning Research Intern" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Company / Organization <span className="text-destructive">*</span></label>
              <Input 
                value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} 
                placeholder="e.g. 11-Planet AI Lab" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Type <span className="text-destructive">*</span></label>
              <RadioGroup 
                value={formData.type} onValueChange={(val) => setFormData({...formData, type: val})}
                className="flex items-center gap-6 mt-2"
              >
                <div className="flex items-center space-x-2"><RadioGroupItem value="Online" id="r1" /><Label htmlFor="r1">Online</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="Offline" id="r2" /><Label htmlFor="r2">Offline</Label></div>
                <div className="flex items-center space-x-2"><RadioGroupItem value="Hybrid" id="r3" /><Label htmlFor="r3">Hybrid</Label></div>
              </RadioGroup>
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50">Domain <span className="text-destructive">*</span></label>
              <Select value={formData.domain} onValueChange={val => setFormData({...formData, domain: val})}>
                <SelectTrigger className="w-full h-11 rounded-xl text-slate-900 dark:text-slate-50"><SelectValue placeholder="Select Domain" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="Hardware">Hardware</SelectItem>
                  <SelectItem value="Research">Research</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {internship && (
              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50">Status</label>
                <Select value={formData.status} onValueChange={val => setFormData({...formData, status: val})}>
                  <SelectTrigger className="w-full h-11 rounded-xl text-slate-900 dark:text-slate-50"><SelectValue placeholder="Select Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50">Duration <span className="text-destructive">*</span></label>
              <Input 
                value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} 
                placeholder="e.g. 6 Months" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50">Stipend <span className="text-muted-foreground font-normal">(optional)</span></label>
              <Input 
                value={formData.stipend} onChange={e => setFormData({...formData, stipend: e.target.value})} 
                placeholder="e.g. ₹8,000/mo" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50">Max Students (Intake) <span className="text-destructive">*</span></label>
              <Input 
                type="number" min="1" value={formData.maxStudents} onChange={e => setFormData({...formData, maxStudents: e.target.value})} 
                placeholder="e.g. 10" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50">Application Deadline <span className="text-destructive">*</span></label>
              <Input 
                type="date" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} 
                className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Description <span className="text-destructive">*</span></label>
              <textarea 
                className={`flex min-h-[120px] w-full rounded-xl border border-input bg-transparent text-slate-900 dark:text-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${formData.description.length > 0 && formData.description.length < 100 ? 'border-rose-500 focus-visible:ring-rose-500' : ''}`}
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})} 
                placeholder="Details about the role (minimum 100 characters)..."
              />
              <div className="flex justify-between items-center mt-1">
                {formData.description.length < 100 ? (
                  <span className="error-text mt-0">Must be at least 100 characters. Currently: {formData.description.length}</span>
                ) : (
                  <span className="text-xs text-muted-foreground">Valid length ({formData.description.length})</span>
                )}
              </div>
            </div>

            {/* Poster Tag Arrays */}
            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Skills Required</label>
              <TagInput tags={formData.skills} setTags={(tags) => setFormData({...formData, skills: tags})} placeholder="e.g. Python, TensorFlow..." />
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Requirements</label>
              <TagInput tags={formData.requirements} setTags={(tags) => setFormData({...formData, requirements: tags})} placeholder="Type bullet points and press Enter..." />
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">What You'll Learn</label>
              <TagInput tags={formData.whatYouLearn} setTags={(tags) => setFormData({...formData, whatYouLearn: tags})} placeholder="Type bullet points and press Enter..." />
            </div>

            {/* Poster Image Drop */}
            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Internship Poster Image <span className="text-muted-foreground font-normal">(optional, Max 2MB)</span></label>
              <div {...getPosterProps()} className={`dropzone-container ${isPosterDragActive ? 'is-drag-active' : ''}`}>
                <input {...getPosterInputProps()} />
                {formData.posterUrl ? (
                  <div className="relative inline-block mt-2">
                    <img src={formData.posterUrl} alt="Preview" className="preview-image" />
                    <button 
                      type="button"
                      className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1"
                      onClick={(e) => { e.stopPropagation(); setFormData({...formData, posterUrl: null, posterFile: null}); }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 py-4">
                    <ImageIcon className="w-10 h-10 text-muted-foreground opacity-50" />
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Drag & drop a poster image here</p>
                  </div>
                )}
              </div>
            </div>

            {/* Mentor Details Section */}
            <div className="form-group md:col-span-2 mt-4 pt-4 border-t border-border">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">Mentor Information</h3>
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Mentor Name <span className="text-destructive">*</span></label>
              <Input 
                value={formData.mentor.name} onChange={e => setFormData({...formData, mentor: {...formData.mentor, name: e.target.value}})} 
                placeholder="e.g. Dr. Priya Menon" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>
            
            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Mentor Title / Designation <span className="text-destructive">*</span></label>
              <Input 
                value={formData.mentor.title} onChange={e => setFormData({...formData, mentor: {...formData.mentor, title: e.target.value}})} 
                placeholder="e.g. Research Lead, 11-Planet AI Lab" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground"
              />
            </div>

            <div className="form-group md:col-span-2">
              <label className="form-label text-slate-900 dark:text-slate-50">Mentor Photo <span className="text-muted-foreground font-normal">(optional, Max 2MB)</span></label>
              <div {...getMentorProps()} className={`dropzone-container ${isMentorDragActive ? 'is-drag-active' : ''}`}>
                <input {...getMentorInputProps()} />
                {formData.mentor.photoUrl ? (
                  <div className="relative inline-block mt-2">
                    <img src={formData.mentor.photoUrl} alt="Preview" className="w-24 h-24 rounded-full object-cover border-4 border-background shadow-lg mx-auto" />
                    <button 
                      type="button"
                      className="absolute top-0 right-0 bg-rose-500 text-white rounded-full p-1"
                      onClick={(e) => { e.stopPropagation(); setFormData({...formData, mentor: {...formData.mentor, photoUrl: null, photoFile: null}}); }}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 py-4">
                    <ImageIcon className="w-8 h-8 text-muted-foreground opacity-50" />
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Drop mentor photo here</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          <DialogFooter className="mt-8 pt-6 border-t border-border flex justify-end gap-3 sm:space-x-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading} className="h-11 px-6 rounded-xl text-slate-900 dark:text-slate-50">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading || !isValid()} 
              className={`h-11 px-8 rounded-xl min-w-[120px] transition-all ${
                isValid() ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/20 shadow-lg' : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {internship ? 'Save Changes' : 'Create Internship'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InternshipForm;
