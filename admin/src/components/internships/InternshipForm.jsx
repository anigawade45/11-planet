import React, { useState, useEffect, useCallback } from 'react';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
  SheetDescription,
  SheetFooter
} from '@/components/ui/sheet';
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
import { Loader2, Image as ImageIcon, X } from 'lucide-react';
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
        className="flex-1 min-w-[120px] bg-transparent outline-none text-black dark:text-white text-sm placeholder:text-muted-foreground"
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
    title: '',
    type: 'Online',
    domain: '',
    duration: '',
    stipend: '',
    maxStudents: '',
    description: '',
    requirements: [],
    learnings: [],
    poster: null 
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (open) {
      if (internship) {
        setFormData({
          title: internship.title || '',
          type: internship.type || 'Online',
          domain: internship.domain || '',
          duration: internship.duration || '',
          stipend: internship.stipend || '',
          maxStudents: internship.maxStudents || '',
          description: internship.description || '',
          requirements: internship.requirements || [],
          learnings: internship.learnings || [],
          poster: null 
        });
        setPreview(internship.posterUrl || null); // assuming url exists for edit
      } else {
        setFormData({
          title: '',
          type: 'Online',
          domain: '',
          duration: '',
          stipend: '',
          maxStudents: '',
          description: '',
          requirements: [],
          learnings: [],
          poster: null
        });
        setPreview(null);
      }
    }
  }, [open, internship]);

  // Dropzone setup
  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles?.length > 0) {
      const file = acceptedFiles[0];
      setFormData(prev => ({ ...prev, poster: file }));
      setPreview(URL.createObjectURL(file));
    }
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'image/*': [] },
    maxSize: 2 * 1024 * 1024, // 2MB
    multiple: false,
    onDropRejected: () => toast.error("File rejected. Must be an image under 2MB.")
  });

  // Validations
  const isValid = () => {
    if (!formData.title || !formData.type || !formData.domain || !formData.duration || !formData.maxStudents) return false;
    if (formData.description.length < 100) return false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid()) return;

    setLoading(true);
    try {
      // Simulate API call using FormData to represent image upload
      const submissionData = new FormData();
      Object.keys(formData).forEach(key => {
        if (Array.isArray(formData[key])) {
          submissionData.append(key, JSON.stringify(formData[key]));
        } else if (formData[key] !== null) {
          submissionData.append(key, formData[key]);
        }
      });

      await new Promise(r => setTimeout(r, 1200));

      // Mock response
      const mockSavedInternship = {
        _id: internship ? internship._id : Math.random().toString(36).substr(2, 9),
        ...formData,
        posterUrl: preview,
        status: internship ? internship.status : 'Active',
        createdAt: internship ? internship.createdAt : new Date().toISOString()
      };

      toast.success(internship ? 'Internship updated successfully!' : 'Internship created successfully!');
      onSuccess(mockSavedInternship);
      onClose();
    } catch (error) {
      toast.error('Failed to save internship');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent className="sm:max-w-2xl border-l border-border bg-background text-black dark:text-white overflow-y-auto">
        <SheetHeader className="mb-6 mt-2">
          <SheetTitle className="text-2xl font-bold tracking-tight text-black dark:text-white">
            {internship ? 'Edit Internship' : 'Create Internship'}
          </SheetTitle>
          <SheetDescription className="text-muted-foreground">
            {internship ? 'Update the details for this internship.' : 'Fill in the details to post a new internship.'}
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="internship-form-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Title */}
            <div className="form-group md:col-span-2">
              <label className="form-label">Title <span className="text-destructive">*</span></label>
              <Input 
                value={formData.title} 
                onChange={e => setFormData({...formData, title: e.target.value})} 
                placeholder="e.g. Frontend Developer Intern"
                className="h-11 rounded-xl"
              />
              {!formData.title && <span className="error-text">Title is required</span>}
            </div>

            {/* Type Radio */}
            <div className="form-group md:col-span-2">
              <label className="form-label">Type <span className="text-destructive">*</span></label>
              <RadioGroup 
                value={formData.type} 
                onValueChange={(val) => setFormData({...formData, type: val})}
                className="flex items-center gap-6 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Online" id="r1" />
                  <Label htmlFor="r1">Online</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Offline" id="r2" />
                  <Label htmlFor="r2">Offline</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Hybrid" id="r3" />
                  <Label htmlFor="r3">Hybrid</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Domain */}
            <div className="form-group">
              <label className="form-label">Domain <span className="text-destructive">*</span></label>
              <Select 
                value={formData.domain} 
                onValueChange={val => setFormData({...formData, domain: val})}
              >
                <SelectTrigger className="w-full h-11 rounded-xl">
                  <SelectValue placeholder="Select Domain" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="Hardware">Hardware</SelectItem>
                  <SelectItem value="Research">Research</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                </SelectContent>
              </Select>
              {!formData.domain && <span className="error-text">Domain is required</span>}
            </div>

            {/* Duration */}
            <div className="form-group">
              <label className="form-label">Duration <span className="text-destructive">*</span></label>
              <Input 
                value={formData.duration} 
                onChange={e => setFormData({...formData, duration: e.target.value})} 
                placeholder="e.g. 3 Months"
                className="h-11 rounded-xl"
              />
              {!formData.duration && <span className="error-text">Duration is required</span>}
            </div>

            {/* Stipend */}
            <div className="form-group">
              <label className="form-label">Stipend <span className="text-muted-foreground font-normal">(optional)</span></label>
              <Input 
                value={formData.stipend} 
                onChange={e => setFormData({...formData, stipend: e.target.value})} 
                placeholder="Amount or leave blank for 'Unpaid'"
                className="h-11 rounded-xl"
              />
            </div>

            {/* Max Students */}
            <div className="form-group">
              <label className="form-label">Max Students <span className="text-destructive">*</span></label>
              <Input 
                type="number"
                min="1"
                value={formData.maxStudents} 
                onChange={e => setFormData({...formData, maxStudents: e.target.value})} 
                placeholder="e.g. 5"
                className="h-11 rounded-xl"
              />
              {!formData.maxStudents && <span className="error-text">Max students count is required</span>}
            </div>

            {/* Description */}
            <div className="form-group md:col-span-2">
              <label className="form-label">Description <span className="text-destructive">*</span></label>
              <textarea 
                className={`flex min-h-[120px] w-full rounded-xl border border-input bg-transparent text-black dark:text-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${formData.description.length > 0 && formData.description.length < 100 ? 'border-rose-500 focus-visible:ring-rose-500' : ''}`}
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

            {/* Requirements Tags */}
            <div className="form-group md:col-span-2">
              <label className="form-label">Requirements</label>
              <TagInput 
                tags={formData.requirements} 
                setTags={(tags) => setFormData({...formData, requirements: tags})} 
                placeholder="Type and press Enter to add..." 
              />
            </div>

            {/* Learnings Tags */}
            <div className="form-group md:col-span-2">
              <label className="form-label">What You'll Learn</label>
              <TagInput 
                tags={formData.learnings} 
                setTags={(tags) => setFormData({...formData, learnings: tags})} 
                placeholder="Type and press Enter to add..." 
              />
            </div>

            {/* Poster Image */}
            <div className="form-group md:col-span-2">
              <label className="form-label">Poster Image <span className="text-muted-foreground font-normal">(optional, Max 2MB)</span></label>
              <div {...getRootProps()} className={`dropzone-container ${isDragActive ? 'is-drag-active' : ''}`}>
                <input {...getInputProps()} />
                {preview ? (
                  <div className="relative inline-block">
                    <img src={preview} alt="Preview" className="preview-image" />
                    <button 
                      type="button"
                      className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1 shadow-md hover:bg-rose-600 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFormData({...formData, poster: null});
                        setPreview(null);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 py-4">
                    <ImageIcon className="w-10 h-10 text-muted-foreground opacity-50" />
                    <p className="text-sm font-medium text-muted-foreground">Drag & drop an image here, or click to select</p>
                    <p className="text-xs text-muted-foreground opacity-70">JPG, PNG or WEBP (max 2MB)</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          <SheetFooter className="mt-8 flex gap-3 sm:justify-end">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading} className="w-full sm:w-auto h-11 rounded-xl">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading || !isValid()} 
              className={`w-full sm:w-auto h-11 rounded-xl min-w-[120px] transition-all ${
                isValid() ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-primary/20 shadow-lg' : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {internship ? 'Save Changes' : 'Create Internship'}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default InternshipForm;
