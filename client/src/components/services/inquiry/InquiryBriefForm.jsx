import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Upload } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function InquiryBriefForm({ formData, handleInputChange, documentFile, handleFileChange }) {
  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border pb-2 flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> <span>Requirements Details</span>
        </h3>

        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explain your project requirements</Label>
          <Textarea 
            name="projectBrief"
            placeholder="Please describe the features, targets, goals, and mechanical or coding specifications for the service you require..." 
            value={formData.projectBrief}
            onChange={handleInputChange}
            required
            className="min-h-[160px] bg-background border-border rounded-xl p-4 focus:border-primary/50 resize-none leading-relaxed text-foreground"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Upload Reference Document / Wireframes (Optional)</Label>
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer bg-background hover:bg-muted/30 transition-all">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                <Upload className="w-8 h-8 text-primary mb-2" />
                <p className="text-sm text-foreground font-semibold truncate max-w-full">
                  {documentFile ? documentFile.name : "Click to select a document"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX, ZIP or image files up to 5MB</p>
              </div>
              <input 
                id="document-upload-input"
                type="file" 
                accept=".pdf,.doc,.docx,.zip,.png,.jpg,.jpeg"
                className="hidden" 
                onChange={handleFileChange} 
              />
            </label>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
