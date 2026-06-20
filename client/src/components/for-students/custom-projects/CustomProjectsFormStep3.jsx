import { Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const CustomProjectsFormStep3 = ({ formData, documentFile, onInputChange, onFileChange }) => (
  <div className="space-y-4">
    <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2">Project Specifications</h3>
    <div className="space-y-2">
      <Label htmlFor="cp-projectName" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Project Name</Label>
      <Input id="cp-projectName" name="projectName" placeholder="Enter a descriptive project name" value={formData.projectName} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
    </div>
    <div className="space-y-2">
      <Label htmlFor="cp-techStack" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tech Stack (Optional)</Label>
      <Input id="cp-techStack" name="techStack" placeholder="e.g. Arduino, ESP32, React, Node.js" value={formData.techStack} onChange={onInputChange} className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
    </div>
    <div className="space-y-2">
      <Label htmlFor="cp-projectIdea" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explain your project idea &amp; requirements</Label>
      <Textarea id="cp-projectIdea" name="projectIdea" placeholder="Provide detailed specs of your project idea..." value={formData.projectIdea} onChange={onInputChange} required aria-required="true" className="min-h-[140px] bg-background border-border rounded-xl p-4 focus:border-primary/50 resize-none leading-relaxed text-foreground" />
    </div>
    <div className="space-y-2">
      <Label htmlFor="cp-document-upload" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Project Outline / Proposal Document</Label>
      <label htmlFor="cp-document-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer bg-background hover:bg-muted/30 transition-all">
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
          <Upload className="w-8 h-8 text-primary mb-2" aria-hidden="true" />
          <p className="text-sm text-foreground font-semibold truncate max-w-full">{documentFile ? documentFile.name : 'Click to upload document'}</p>
          <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX up to 5MB (Mandatory)</p>
        </div>
        <input id="cp-document-upload" type="file" accept=".pdf,.doc,.docx" required aria-required="true" className="hidden" onChange={onFileChange} />
      </label>
    </div>
  </div>
);

export default CustomProjectsFormStep3;
