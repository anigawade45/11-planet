import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import { Loader2, Image as ImageIcon, X, File as FileIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const categoriesConfig = {
  "School Projects": ["Physics Projects", "Chemistry Projects", "Biology / Life Science", "Environmental Science", "Mathematics Models", "Robotics & Automation", "Electronics & IoT", "Renewable Energy", "Computer Science & Coding", "DIY Working Models"],
  "Diploma Projects": ["Computer Engineering", "IT", "Electrical", "Mechanical", "Civil", "Electronics", "AI & Data Science", "IoT", "Final Year Projects"],
  "UG Degree Projects": ["BE / BTech Projects", "BCA Projects", "BBA Projects"],
  "PG Degree Projects": ["ME / MTech Projects", "MBA Projects", "MCA Projects"]
};

// Reusable Tag Input
function TagInput({ tags, setTags, placeholder }) {
  const [input, setInput] = useState('');

  const addTag = (val) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    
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
        <span key={i} className='bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1'>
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

const ProjectForm = ({ open, onClose, project = null, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    domain: '',
    tags: [],
    details: '',
    videoDemoLink: '',
    basePrice: '',
    discountedPrice: '',
    documentPrice: '',
    posterUrl: null,
    posterFile: null,
    documentFile: null,
    documentPath: null
  });

  const [discountInput, setDiscountInput] = useState('');
  const [discountType, setDiscountType] = useState('flat'); // 'flat' or 'percent'

  useEffect(() => {
    if (open) {
      if (project) {
        setFormData({
          ...project,
          posterUrl: project.posterPath || null,
          posterFile: null,
          documentFile: null,
          documentPath: project.documentPath || null
        });
        
        // Calculate the initial discount input representation based on existing data
        if (project.basePrice && project.discountedPrice !== undefined && project.discountedPrice < project.basePrice) {
            setDiscountType('flat');
            setDiscountInput(String(project.basePrice - project.discountedPrice));
        } else {
            setDiscountInput('');
        }
      } else {
        setFormData({
          name: '', category: '', subcategory: '', domain: '', tags: [],
          details: '', videoDemoLink: '', basePrice: '', discountedPrice: '', documentPrice: '',
          posterUrl: null, posterFile: null, documentFile: null, documentPath: null
        });
        setDiscountInput('');
      }
    }
  }, [open, project]);

  // Recalculate discountedPrice when basePrice, discountInput, or discountType changes
  useEffect(() => {
      const base = Number(formData.basePrice);
      const disc = Number(discountInput);
      
      if (!isNaN(base) && base >= 0) {
          if (!isNaN(disc) && disc > 0 && discountInput !== '') {
              let calculatedPrice = base;
              if (discountType === 'flat') {
                  calculatedPrice = Math.max(0, base - disc);
              } else if (discountType === 'percent') {
                  calculatedPrice = Math.max(0, base - (base * (disc / 100)));
              }
              setFormData(prev => ({ ...prev, discountedPrice: calculatedPrice }));
          } else {
              setFormData(prev => ({ ...prev, discountedPrice: base }));
          }
      }
  }, [formData.basePrice, discountInput, discountType]);

  const handleChange = (field, value) => {
    setFormData(prev => {
        const newData = { ...prev, [field]: value };
        if (field === 'category') {
            newData.subcategory = ''; // reset subcategory on category change
        }
        return newData;
    });
  };

  const onPosterDrop = useCallback(accepted => {
    if (accepted?.length > 0) {
      handleChange('posterFile', accepted[0]);
      handleChange('posterUrl', URL.createObjectURL(accepted[0]));
    }
  }, []);
  const { getRootProps: getPosterProps, getInputProps: getPosterInputProps } = useDropzone({
    onDrop: onPosterDrop, accept: { 'image/*': [] }, maxSize: 5000000, multiple: false
  });

  const onDocDrop = useCallback(accepted => {
    if (accepted?.length > 0) {
      handleChange('documentFile', accepted[0]);
    }
  }, []);
  const { getRootProps: getDocProps, getInputProps: getDocInputProps } = useDropzone({
    onDrop: onDocDrop, 
    accept: { 'application/pdf': ['.pdf'], 'application/zip': ['.zip', '.rar'] }, 
    maxSize: 50000000, 
    multiple: false
  });

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    if (!formData.name || !formData.category || !formData.subcategory || !formData.details || formData.basePrice === '' || formData.documentPrice === '') {
      toast.error('Please fill all required fields');
      return;
    }
    if (!formData.posterFile && !formData.posterUrl) {
      toast.error('Poster image is required');
      return;
    }

    setLoading(true);
    try {
      const form = new FormData();
      
      form.append('name', formData.name);
      form.append('category', formData.category);
      form.append('subcategory', formData.subcategory);
      form.append('domain', formData.domain);
      form.append('videoDemoLink', formData.videoDemoLink);
      form.append('basePrice', formData.basePrice);
      form.append('discountedPrice', formData.discountedPrice);
      form.append('documentPrice', formData.documentPrice);
      form.append('details', formData.details);
      form.append('tags', JSON.stringify(formData.tags));

      if (formData.posterFile) form.append('poster', formData.posterFile);
      if (formData.documentFile) form.append('document', formData.documentFile);

      let savedProject;
      if (project) {
        const { data } = await adminApi.patch(`/projects/${project._id}`, form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        savedProject = data.data;
        toast.success('Project updated successfully!');
      } else {
        const { data } = await adminApi.post('/projects', form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        savedProject = data.data;
        toast.success('Project created successfully!');
      }

      onSuccess(savedProject);
    } catch (error) {
      console.error(error);
      toast.error('Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-6xl border border-border rounded-xl bg-background text-slate-900 dark:text-slate-50 overflow-y-auto max-h-[90vh]">
        <DialogHeader className="mb-6 mt-2">
          <DialogTitle className="text-2xl font-bold tracking-tight">
            {project ? 'Edit Project' : 'Add New Project'}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Media & Categorization */}
          <div className="space-y-6">
            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50 mb-2 block font-semibold">Poster Image <span className="text-destructive">*</span></label>
              <div {...getPosterProps()} className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:bg-muted/30 transition-all bg-background">
                <input {...getPosterInputProps()} />
                {formData.posterUrl ? (
                  <div className="relative inline-block mt-2">
                    <img src={formData.posterUrl} alt="Preview" className="max-h-48 rounded-lg object-contain mx-auto" />
                    <button type="button" className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1" onClick={(e) => { e.stopPropagation(); handleChange('posterUrl', null); handleChange('posterFile', null); }}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div>
                    <ImageIcon className="w-10 h-10 mx-auto text-muted-foreground opacity-50 mb-2" />
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Drag & drop project poster here</p>
                    <p className="text-xs text-muted-foreground mt-1">Accepts images up to 5MB</p>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Video Demo Link</label>
                <Input value={formData.videoDemoLink} onChange={e => handleChange('videoDemoLink', e.target.value)} placeholder="e.g. https://youtube.com/watch?v=..." className="h-11 rounded-xl" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Category <span className="text-destructive">*</span></label>
                <Select value={formData.category} onValueChange={val => handleChange('category', val)}>
                  <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    {Object.keys(categoriesConfig).map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Subcategory <span className="text-destructive">*</span></label>
                <Select value={formData.subcategory} onValueChange={val => handleChange('subcategory', val)} disabled={!formData.category}>
                  <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Select Subcategory" /></SelectTrigger>
                  <SelectContent>
                    {formData.category && categoriesConfig[formData.category].map(sub => (
                        <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50 mb-2 block font-semibold">Project Documents <span className="text-muted-foreground font-normal">(Optional)</span></label>
              <div {...getDocProps()} className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:bg-muted/30 transition-all bg-background">
                <input {...getDocInputProps()} />
                {formData.documentFile ? (
                  <div className="flex items-center justify-center gap-2">
                      <FileIcon className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium">{formData.documentFile.name}</span>
                      <button type="button" onClick={(e) => { e.stopPropagation(); handleChange('documentFile', null); }}><X className="w-4 h-4 text-rose-500" /></button>
                  </div>
                ) : formData.documentPath ? (
                  <div className="flex flex-col items-center justify-center gap-2">
                      <div className="flex items-center gap-2">
                          <FileIcon className="w-6 h-6 text-emerald-500" />
                          <span className="text-sm font-medium text-emerald-600">Document Uploaded Successfully</span>
                      </div>
                      <span className="text-xs text-muted-foreground">Upload a new file to replace it</span>
                  </div>
                ) : (
                  <div>
                    <FileIcon className="w-8 h-8 mx-auto text-muted-foreground opacity-50 mb-2" />
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Upload Zip or PDF documents</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Metadata & Details */}
          <div className="space-y-6">
            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Project Name <span className="text-destructive">*</span></label>
              <Input value={formData.name} onChange={e => handleChange('name', e.target.value)} placeholder="e.g. Smart Irrigation System" className="h-11 rounded-xl" />
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Primary Domain</label>
              <Input value={formData.domain} onChange={e => handleChange('domain', e.target.value)} placeholder="e.g. IoT, Embedded Systems" className="h-11 rounded-xl" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                    <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Base Price (₹) <span className="text-destructive">*</span></label>
                    <Input type="number" min="0" value={formData.basePrice} onChange={e => handleChange('basePrice', e.target.value)} placeholder="0 for Free" className="h-11 rounded-xl" />
                </div>
                <div className="form-group">
                    <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Documents Add-on Price (₹) <span className="text-destructive">*</span></label>
                    <Input type="number" min="0" value={formData.documentPrice} onChange={e => handleChange('documentPrice', e.target.value)} placeholder="Price for buying docs" className="h-11 rounded-xl" />
                </div>
            </div>

            <div className="form-group bg-muted/30 p-4 rounded-xl border border-border">
                <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Discount (Optional)</label>
                <div className="flex gap-2">
                    <div className="flex-1">
                        <Input type="number" min="0" value={discountInput} onChange={e => setDiscountInput(e.target.value)} placeholder={`Enter discount...`} className="h-11 rounded-xl bg-background" />
                    </div>
                    <Select value={discountType} onValueChange={setDiscountType}>
                        <SelectTrigger className="w-[100px] h-11 rounded-xl bg-background"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="flat">Flat (₹)</SelectItem>
                            <SelectItem value="percent">% Off</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                {formData.basePrice > 0 && formData.discountedPrice !== formData.basePrice && (
                    <p className="text-xs text-emerald-600 mt-2 font-semibold">Final Price will be: ₹{formData.discountedPrice}</p>
                )}
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Tags</label>
              <TagInput tags={formData.tags} setTags={tags => handleChange('tags', tags)} placeholder="React, Node.js, Hardware..." />
            </div>

            <div className="form-group">
              <label className="form-label text-slate-900 dark:text-slate-50 block font-semibold mb-2">Details / Description <span className="text-destructive">*</span></label>
              <textarea
                className="flex min-h-[160px] w-full rounded-xl border border-input bg-transparent text-slate-900 dark:text-slate-50 px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                value={formData.details}
                onChange={e => handleChange('details', e.target.value)}
                placeholder="Detailed explanation of the project, features, and deliverables..."
              />
            </div>

          </div>

        </div>

        <DialogFooter className="mt-8 pt-6 border-t border-border flex justify-end gap-3">
            <Button type="button" variant="ghost" className="h-11 px-6 rounded-xl font-bold" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="button" onClick={handleSubmit} disabled={loading} className="h-11 px-8 rounded-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-all">
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {project ? 'Save Changes' : 'Create Project'}
            </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
};

export default ProjectForm;
