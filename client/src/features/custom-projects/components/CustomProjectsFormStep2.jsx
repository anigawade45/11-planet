import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const CustomProjectsFormStep2 = ({ formData, onInputChange }) => (
  <div className="space-y-4">
    <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2">Student 2 Details (Partner)</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="cp-student2Name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
        <Input id="cp-student2Name" name="student2Name" placeholder="Enter partner name" value={formData.student2Name} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="cp-student2Email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
        <Input id="cp-student2Email" name="student2Email" type="email" placeholder="student2@domain.com" value={formData.student2Email} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
      </div>
    </div>
    <div className="space-y-2">
      <Label htmlFor="cp-student2Contact" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Contact Number</Label>
      <Input id="cp-student2Contact" name="student2Contact" type="tel" placeholder="e.g. +91 98765 43211" value={formData.student2Contact} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
    </div>
  </div>
);

export default CustomProjectsFormStep2;
