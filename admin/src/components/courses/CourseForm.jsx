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
import { useDropzone } from 'react-dropzone';
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import { Loader2, Image as ImageIcon, X, Check, ArrowUp, ArrowDown, Plus, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import adminApi from '@/lib/adminApi';
import '../../styles/components/CourseForm.css';

// Reusable Tag Input
function TagInput({ tags, setTags, placeholder }) {
  const [input, setInput] = useState('');

  const addTag = (val) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    
    // Split by comma if present
    const newTags = trimmed.split(',').map(t => t.trim()).filter(t => t !== '' && !tags.includes(t));
    if (newTags.length > 0) {
      setTags([...tags, ...newTags]);
      setInput('');
    } else {
      setInput('');
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    }
  };

  const handleBlur = () => {
    addTag(input);
  };

  return (
    <div className='flex flex-wrap gap-2 border border-input rounded-xl p-3 bg-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 transition-all min-h-[50px]'>
      {tags.map((t, i) => (
        <span key={i} className='chip'>
          {t}
          <button type="button" onClick={() => setTags(tags.filter((_, j) => j !== i))}><X className="w-3 h-3" /></button>
        </span>
      ))}
      <input
        className="flex-1 min-w-[120px] bg-transparent outline-none text-slate-900 dark:text-slate-50 text-sm placeholder:text-muted-foreground"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKey}
        onBlur={handleBlur}
        placeholder={tags.length === 0 ? placeholder : "Add more..."}
      />
    </div>
  );
}

const STEPS = [
  { id: 1, label: 'Basic Info' },
  { id: 2, label: 'Details' },
  { id: 3, label: 'Syllabus' },
  { id: 4, label: 'Instructor' },
  { id: 5, label: 'Review' }
];

const CourseForm = ({ open, onClose, course = null, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    domain: '',
    level: '',
    price: '',
    duration: '',
    posterUrl: null,
    posterFile: null,
    description: '',
    learnings: [],
    syllabus: [
      { week: 1, title: '', topics: [] }
    ],
    instructor: {
      name: '',
      title: '',
      bio: '',
      photoUrl: null,
      photoFile: null
    }
  });

  useEffect(() => {
    if (open) {
      setCurrentStep(1);
      if (course) {
        setFormData({
          ...course,
          posterUrl: (course.posterUrl && !course.posterUrl.startsWith('blob:')) ? course.posterUrl : null,
          syllabus: course.syllabus?.length > 0 ? course.syllabus : [{ week: 1, title: '', topics: [] }],
          instructor: course.instructor ? {
            ...course.instructor,
            photoUrl: (course.instructor.photoUrl && !course.instructor.photoUrl.startsWith('blob:')) ? course.instructor.photoUrl : null,
            photoFile: null
          } : { name: '', title: '', bio: '', photoUrl: null, photoFile: null },
          posterFile: null
        });
      } else {
        setFormData({
          title: '', tagline: '', domain: '', level: '', price: '', duration: '',
          posterUrl: null, posterFile: null, description: '', learnings: [],
          syllabus: [{ week: 1, title: '', topics: [] }],
          instructor: { name: '', title: '', bio: '', photoUrl: null, photoFile: null }
        });
      }
    }
  }, [open, course]);

  // Handle Input Changes generically
  const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));
  const handleInstructorChange = (field, value) => {
    setFormData(prev => ({ ...prev, instructor: { ...prev.instructor, [field]: value } }));
  };

  // Syllabus Builders
  const addWeek = () => {
    setFormData(prev => ({
      ...prev,
      syllabus: [...prev.syllabus, { week: prev.syllabus.length + 1, title: '', topics: [] }]
    }));
  };

  const removeWeek = (index) => {
    setFormData(prev => {
      const updated = prev.syllabus.filter((_, i) => i !== index);
      // Re-assign week numbers
      updated.forEach((w, i) => w.week = i + 1);
      return { ...prev, syllabus: updated };
    });
  };

  const updateWeek = (index, field, value) => {
    setFormData(prev => {
      const updated = [...prev.syllabus];
      updated[index][field] = value;
      return { ...prev, syllabus: updated };
    });
  };

  const moveWeek = (index, direction) => {
    setFormData(prev => {
      if (direction === 'up' && index > 0) {
        const updated = [...prev.syllabus];
        [updated[index], updated[index - 1]] = [updated[index - 1], updated[index]];
        updated.forEach((w, i) => w.week = i + 1);
        return { ...prev, syllabus: updated };
      }
      if (direction === 'down' && index < prev.syllabus.length - 1) {
        const updated = [...prev.syllabus];
        [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
        updated.forEach((w, i) => w.week = i + 1);
        return { ...prev, syllabus: updated };
      }
      return prev;
    });
  };

  // Dropzone Handlers
  const onPosterDrop = useCallback(accepted => {
    if (accepted?.length > 0) {
      handleChange('posterFile', accepted[0]);
      handleChange('posterUrl', URL.createObjectURL(accepted[0]));
    }
  }, []);
  const { getRootProps: getPosterProps, getInputProps: getPosterInputProps } = useDropzone({
    onDrop: onPosterDrop, accept: { 'image/*': [] }, maxSize: 2000000, multiple: false
  });

  const onInstructorPhotoDrop = useCallback(accepted => {
    if (accepted?.length > 0) {
      handleInstructorChange('photoFile', accepted[0]);
      handleInstructorChange('photoUrl', URL.createObjectURL(accepted[0]));
    }
  }, []);
  const { getRootProps: getInsProps, getInputProps: getInsInputProps } = useDropzone({
    onDrop: onInstructorPhotoDrop, accept: { 'image/*': [] }, maxSize: 2000000, multiple: false
  });

  // Validations per step
  const validateStep = (step) => {
    if (step === 1) {
      return formData.title && formData.tagline && formData.domain && formData.level && formData.duration && formData.price !== '';
    }
    if (step === 2) {
      return formData.description?.length >= 150;
    }
    if (step === 3) {
      return formData.syllabus.every(w => w.title.trim() !== '' && w.topics.length > 0);
    }
    if (step === 4) {
      return formData.instructor.name && formData.instructor.title && formData.instructor.bio;
    }
    return true; // step 5 is just submit
  };

  const nextStep = () => validateStep(currentStep) && setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  // Submit Handler
  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    
    // Prevent accidental 'Enter' key form submissions before Step 5
    if (currentStep < 5) {
      if (validateStep(currentStep)) {
        nextStep();
      }
      return;
    }

    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) {
      toast.error('Please complete all required fields properly');
      return;
    }

    setLoading(true);
    try {
<<<<<<< HEAD
      const payload = {
        title: formData.title,
        tagline: formData.tagline,
        description: formData.description,
        instructor: formData.instructor.name,
        duration: formData.duration,
        price: formData.price,
        thumbnail: formData.posterUrl,
        category: formData.domain,
        level: formData.level,
        learnings: formData.learnings,
        syllabus: formData.syllabus,
        status: course ? course.status : 'Draft'
=======
      const form = new FormData();
      
      // Basic info
      form.append('title', formData.title);
      form.append('tagline', formData.tagline);
      form.append('domain', formData.domain);
      form.append('level', formData.level);
      form.append('price', formData.price);
      form.append('duration', formData.duration);
      form.append('description', formData.description);
      
      // Only append posterUrl if it's a real URL (not a blob)
      if (formData.posterUrl && !formData.posterUrl.startsWith('blob:')) {
        form.append('posterUrl', formData.posterUrl);
      }
      
      // Arrays and Objects as JSON strings
      form.append('learnings', JSON.stringify(formData.learnings));
      form.append('syllabus', JSON.stringify(formData.syllabus));
      
      // Instructor (as JSON string, but without the file)
      const instructorData = {
        name: formData.instructor.name,
        title: formData.instructor.title,
        bio: formData.instructor.bio,
        // Only include photoUrl if it's a real URL
        photoUrl: (formData.instructor.photoUrl && !formData.instructor.photoUrl.startsWith('blob:')) 
          ? formData.instructor.photoUrl 
          : null
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
      };
      form.append('instructor', JSON.stringify(instructorData));

<<<<<<< HEAD
      let response;
      if (course) {
        response = await adminApi.patch(`/admin/courses/${course._id}`, payload);
      } else {
        response = await adminApi.post('/admin/courses', payload);
      }

      if (response.data.success) {
        toast.success(course ? 'Course updated successfully!' : 'Course created successfully!');
        onSuccess(response.data.course);
        onClose();
      }
    } catch (error) {
      console.error("Save failed:", error);
=======
      // Files
      if (formData.posterFile) {
        form.append('posterFile', formData.posterFile);
      }
      if (formData.instructor.photoFile) {
        form.append('instructorPhoto', formData.instructor.photoFile);
      }

      let savedCourse;
      if (course) {
        const { data } = await adminApi.put(`/courses/${course._id}`, form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        savedCourse = data.data;
        toast.success('Course updated successfully!');
      } else {
        // Explicitly set status to Published for new courses
        form.append('status', 'Published');
        const { data } = await adminApi.post('/courses', form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        savedCourse = data.data;
        toast.success('Course created successfully!');
      }

      onSuccess(savedCourse);
      onClose();
    } catch (error) {
      console.error(error);
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
      toast.error('Failed to save course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-5xl border border-border rounded-xl bg-background text-slate-900 dark:text-slate-50 overflow-y-auto max-h-[90vh]">
        <DialogHeader className="mb-6 mt-2">
          <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {course ? 'Edit Course' : 'Create New Course'}
          </DialogTitle>
        </DialogHeader>

        {/* Stepper Header */}
        <div className="stepper-container">
          <div className="stepper-line"></div>
          {STEPS.map((step) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            return (
              <div key={step.id} className={`stepper-step ${isActive ? 'active' : ''}`}>
                <div className={`step-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                  {isCompleted ? <Check className="w-5 h-5" /> : step.id}
                </div>
                <span className="step-label hidden sm:block">{step.label}</span>
              </div>
            );
          })}
        </div>

        <div className="course-form-container mt-8">

          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="form-group md:col-span-2">
                <label className="form-label text-slate-900 dark:text-slate-50">Course Title <span className="text-destructive">*</span></label>
                <Input value={formData.title} onChange={e => handleChange('title', e.target.value)} placeholder="e.g. Advanced Meta Frontend Developer" className="h-11 rounded-xl text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground" />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label text-slate-900 dark:text-slate-50">Tagline <span className="text-destructive">*</span></label>
                <Input value={formData.tagline} onChange={e => handleChange('tagline', e.target.value)} placeholder="A short, catchy description (1 line)" className="h-11 rounded-xl text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground" />
              </div>

              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50">Domain <span className="text-destructive">*</span></label>
                <Select value={formData.domain} onValueChange={val => handleChange('domain', val)}>
                  <SelectTrigger className="h-11 rounded-xl text-slate-900 dark:text-slate-50"><SelectValue placeholder="Select Domain" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Hardware">Hardware</SelectItem>
                    <SelectItem value="Research">Research</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50">Level <span className="text-destructive">*</span></label>
                <Select value={formData.level} onValueChange={val => handleChange('level', val)}>
                  <SelectTrigger className="h-11 rounded-xl text-slate-900 dark:text-slate-50"><SelectValue placeholder="Select Level" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50">Price (₹) <span className="text-destructive">*</span></label>
                <Input type="number" min="0" value={formData.price} onChange={e => handleChange('price', e.target.value)} placeholder="0 for Free" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground" />
              </div>

              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50">Duration <span className="text-destructive">*</span></label>
                <Input value={formData.duration} onChange={e => handleChange('duration', e.target.value)} placeholder="e.g. 6 Months" className="h-11 rounded-xl bg-transparent text-slate-900 dark:text-slate-50 placeholder:text-muted-foreground" />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label text-slate-900 dark:text-slate-50">Poster Image <span className="text-muted-foreground font-normal">(Max 2MB)</span></label>
                <div {...getPosterProps()} className="dropzone-container">
                  <input {...getPosterInputProps()} />
                  {formData.posterUrl ? (
                    <div className="relative inline-block mt-2">
                      <img src={formData.posterUrl} alt="Preview" className="preview-image" />
                      <button type="button" className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1" onClick={(e) => { e.stopPropagation(); handleChange('posterUrl', null); handleChange('posterFile', null); }}>
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-4">
                      <ImageIcon className="w-8 h-8 mx-auto text-muted-foreground opacity-50 mb-2" />
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Drag & drop course poster here</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50">Course Description <span className="text-destructive">*</span></label>
                <textarea
                  className={`flex min-h-[200px] w-full rounded-xl border border-input bg-transparent text-slate-900 dark:text-slate-50 px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${formData.description.length > 0 && formData.description.length < 150 ? 'border-rose-500 focus-visible:ring-rose-500' : ''}`}
                  value={formData.description}
                  onChange={e => handleChange('description', e.target.value)}
                  placeholder="Detailed explanation of the course, target audience, and pre-requisites (minimum 150 characters)..."
                />
                <div className="flex justify-between items-center mt-1">
                  {formData.description.length < 150 ? (
                    <span className="error-text mt-0">Must be at least 150 characters. Currently: {formData.description.length}</span>
                  ) : (
                    <span className="text-xs text-muted-foreground">Valid length ({formData.description.length})</span>
                  )}
                </div>
              </div>

              <div className="form-group mt-6">
                <label className="form-label text-slate-900 dark:text-slate-50">What You'll Learn <span className="text-muted-foreground font-normal">(Add bullet points)</span></label>
                <TagInput tags={formData.learnings} setTags={tags => handleChange('learnings', tags)} placeholder="Type a learning outcome and press Enter..." />
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center bg-muted/40 p-4 rounded-xl border border-border">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">Syllabus Builder</h3>
                  <p className="text-sm text-muted-foreground">Add weeks and respective topics to define the course journey.</p>
                </div>
                <Button type="button" onClick={addWeek} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-10 px-4 rounded-xl font-medium transition-all gap-2">
                  <Plus className="w-4 h-4" /> Add Week
                </Button>
              </div>

              <div className="space-y-4">
                {formData.syllabus.map((weekData, index) => (
                  <div key={index} className="week-container bg-background">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <span className={`font-bold w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${!weekData.title.trim() || weekData.topics.length === 0 ? 'bg-rose-500/10 text-rose-500' : 'bg-primary/10 text-primary'}`}>W{weekData.week}</span>
                        <div className="flex-1 sm:w-auto flex flex-col gap-1">
                          <Input
                            value={weekData.title}
                            onChange={e => updateWeek(index, 'title', e.target.value)}
                            placeholder="e.g. Introduction to HTML"
                            className={`h-10 rounded-lg border-input bg-transparent text-slate-900 dark:text-slate-50 font-medium sm:min-w-[300px] ${!weekData.title.trim() ? 'border-rose-500 focus-visible:ring-rose-500' : ''}`}
                          />
                          {!weekData.title.trim() && <span className="text-[10px] text-rose-500 font-bold uppercase ml-1">Title is required</span>}
                        </div>
                      </div>
                      <div className="syllabus-controls shrink-0">
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-slate-900 dark:text-slate-50" disabled={index === 0} onClick={() => moveWeek(index, 'up')}><ArrowUp className="w-4 h-4" /></Button>
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-slate-900 dark:text-slate-50" disabled={index === formData.syllabus.length - 1} onClick={() => moveWeek(index, 'down')}><ArrowDown className="w-4 h-4" /></Button>
                        <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-rose-500 hover:text-rose-600 hover:bg-rose-500/10 ml-2" onClick={() => removeWeek(index)}><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    </div>
                    <div className="pl-0 sm:pl-14">
                      <p className={`text-[10px] font-black uppercase mb-1 ml-1 ${weekData.topics.length === 0 ? 'text-rose-500' : 'text-muted-foreground'}`}>
                        Topics {weekData.topics.length === 0 && <span className="lowercase font-bold">(Add at least one)</span>}
                      </p>
                      <TagInput
                        tags={weekData.topics}
                        setTags={tags => updateWeek(index, 'topics', tags)}
                        placeholder="Type a topic and hit Enter..."
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {currentStep === 4 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="form-group md:col-span-2">
                <label className="form-label text-slate-900 dark:text-slate-50">Instructor Name <span className="text-destructive">*</span></label>
                <Input value={formData.instructor.name} onChange={e => handleInstructorChange('name', e.target.value)} placeholder="e.g. John Doe" className="h-11 rounded-xl text-slate-900 dark:text-slate-50" />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label text-slate-900 dark:text-slate-50">Designation / Title <span className="text-destructive">*</span></label>
                <Input value={formData.instructor.title} onChange={e => handleInstructorChange('title', e.target.value)} placeholder="e.g. Senior Software Engineer" className="h-11 rounded-xl text-slate-900 dark:text-slate-50" />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label text-slate-900 dark:text-slate-50">Bio <span className="text-destructive">*</span></label>
                <textarea
                  className="flex min-h-[100px] w-full rounded-xl border border-input bg-transparent text-slate-900 dark:text-slate-50 px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  value={formData.instructor.bio}
                  onChange={e => handleInstructorChange('bio', e.target.value)}
                  placeholder="Short background about the instructor..."
                />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label text-slate-900 dark:text-slate-50">Instructor Photo <span className="text-muted-foreground font-normal">(Optional)</span></label>
                <div {...getInsProps()} className="dropzone-container">
                  <input {...getInsInputProps()} />
                  {formData.instructor.photoUrl ? (
                    <div className="relative inline-block mt-2">
                      <img src={formData.instructor.photoUrl} alt="Preview" className="w-24 h-24 rounded-full object-cover border-4 border-background shadow-lg mx-auto" />
                      <button type="button" className="absolute top-0 right-0 bg-rose-500 text-white rounded-full p-1" onClick={(e) => { e.stopPropagation(); handleInstructorChange('photoUrl', null); handleInstructorChange('photoFile', null); }}>
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-4">
                      <ImageIcon className="w-8 h-8 mx-auto text-muted-foreground opacity-50 mb-2" />
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Select a professional picture</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5 */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
                <h3 className="text-xl font-bold text-primary mb-2">Ready to Publish!</h3>
                <p className="text-sm text-slate-900 dark:text-slate-50">Review the short summary before submitting and going live.</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm mt-4 text-slate-900 dark:text-slate-50 bg-card p-6 rounded-2xl border border-border">
                <div className="col-span-2"><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Course Title</span> <br /><span className="text-base font-medium">{formData.title}</span></div>
                <div className="col-span-2"><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Tagline</span> <br /><span className="text-muted-foreground">{formData.tagline}</span></div>
                <div><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Domain</span> <br />{formData.domain}</div>
                <div><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Level</span> <br />{formData.level}</div>
                <div><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Price</span> <br />{formData.price == 0 ? 'Free' : `₹${formData.price}`}</div>
                <div><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Duration</span> <br />{formData.duration}</div>
                <div><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Syllabus</span> <br />{formData.syllabus.length} Weeks Configured</div>
                <div><span className="font-bold uppercase text-[10px] tracking-wider text-muted-foreground">Instructor</span> <br />{formData.instructor.name}</div>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <DialogFooter className="mt-8 pt-6 border-t border-border flex justify-between gap-3 sm:space-x-0">
            {currentStep > 1 ? (
              <Button type="button" variant="outline" className="h-12 px-6 rounded-xl gap-2 font-bold" onClick={prevStep} disabled={loading}>
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>
            ) : (
              <Button type="button" variant="ghost" className="h-12 px-6 rounded-xl font-bold text-slate-900 dark:text-slate-50" onClick={onClose} disabled={loading}>
                Cancel
              </Button>
            )}

            {currentStep < 5 ? (
              <Button type="button" className="h-12 px-8 rounded-xl gap-2 font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 ml-auto" onClick={nextStep} disabled={!validateStep(currentStep)}>
                Next <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button type="button" onClick={handleSubmit} disabled={loading} className="h-12 px-8 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 ml-auto transition-all">
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                {course ? 'Save Changes' : 'Publish Course'}
              </Button>
            )}
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CourseForm;
