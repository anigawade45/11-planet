import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const CustomProjectsFormStep1 = ({ formData, onInputChange }) => (
  <div className="space-y-4">
    <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2">Student 1 Details (Lead Partner)</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="cp-student1Name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
        <Input id="cp-student1Name" name="student1Name" placeholder="Enter lead student name" value={formData.student1Name} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="cp-student1Email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
        <Input id="cp-student1Email" name="student1Email" type="email" placeholder="student1@domain.com" value={formData.student1Email} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="cp-student1Contact" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Contact Number</Label>
        <Input id="cp-student1Contact" name="student1Contact" type="tel" placeholder="e.g. +91 98765 43210" value={formData.student1Contact} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="cp-domain" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Domain Group</Label>
        <Input id="cp-domain" name="domain" placeholder="e.g. IoT, Web Dev, Mechatronics" value={formData.domain} onChange={onInputChange} required aria-required="true" className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground" />
      </div>
    </div>
  </div>
);

export default CustomProjectsFormStep1;
