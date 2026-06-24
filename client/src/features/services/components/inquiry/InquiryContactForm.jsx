import React from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function InquiryContactForm({ formData, handleInputChange }) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2 flex items-center gap-2">
          <User className="w-4 h-4" /> <span>Contact Information</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</Label>
            <Input 
              name="clientName"
              placeholder="Enter your name" 
              value={formData.clientName}
              onChange={handleInputChange}
              required
              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</Label>
            <Input 
              name="clientEmail"
              type="email"
              placeholder="client@company.com" 
              value={formData.clientEmail}
              onChange={handleInputChange}
              required
              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Contact Number</Label>
            <Input 
              name="clientContact"
              type="tel"
              placeholder="e.g. +91 98765 43210" 
              value={formData.clientContact}
              onChange={handleInputChange}
              required
              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Company / Organization (Optional)</Label>
            <Input 
              name="companyName"
              placeholder="Enter company name" 
              value={formData.companyName}
              onChange={handleInputChange}
              className="h-12 bg-background border-border rounded-xl focus:border-primary/50 text-foreground"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
