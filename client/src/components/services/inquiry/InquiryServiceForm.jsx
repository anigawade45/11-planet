import React from "react";
import { motion } from "framer-motion";
import { Briefcase, DollarSign, CalendarDays } from "lucide-react";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { servicesData } from "@/components/services/data/servicesData";

export default function InquiryServiceForm({ formData, handleServiceSelect, handleSelectChange }) {
  return (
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
  );
}
