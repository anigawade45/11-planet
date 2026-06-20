import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { useDropzone } from "react-dropzone";
import {
  X,
  Plus,
  ArrowRight,
  ArrowLeft,
  Check,
  FileText,
  Upload,
  FileCheck,
  Loader2,
  Trash2,
  AlertCircle,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const ResearchSubmitForm = ({ onSubmitSuccess, onCancel }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    documentType: "Research Paper",
    title: "",
    abstract: "",
    coAuthors: [],
    guideName: "",
    pdfFile: null,
    wordFile: null,
  });

  const [authorInput, setAuthorInput] = useState("");

  const steps = ["Details", "File Upload", "Review"];

  const handleAddAuthor = (e) => {
    if (e.key === "Enter" && authorInput.trim()) {
      e.preventDefault();
      if (!form.coAuthors.includes(authorInput.trim())) {
        setForm((prev) => ({
          ...prev,
          coAuthors: [...prev.coAuthors, authorInput.trim()],
        }));
      }
      setAuthorInput("");
    }
  };

  const removeAuthor = (author) => {
    setForm((prev) => ({
      ...prev,
      coAuthors: prev.coAuthors.filter((a) => a !== author),
    }));
  };

  const onDrop = (acceptedFiles, type) => {
    const file = acceptedFiles[0];
    if (file) {
        if(file.size > 20 * 1024 * 1024) {
            toast.error("File size exceeds 20MB limit.");
            return;
        }
      setForm((prev) => ({ ...prev, [type]: file }));
    }
  };

  const { getRootProps: getPdfProps, getInputProps: getPdfInput } = useDropzone({
    onDrop: (files) => onDrop(files, "pdfFile"),
    maxFiles: 1,
    accept: { "application/pdf": [".pdf"] },
  });

  const { getRootProps: getWordProps, getInputProps: getWordInput } = useDropzone({
    onDrop: (files) => onDrop(files, "wordFile"),
    maxFiles: 1,
    accept: { 
      "application/msword": [".doc"], 
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] 
    },
  });

  const canGoNext = useMemo(() => {
    if (step === 1) return form.title.length > 0 && form.abstract.length >= 100;
    if (step === 2) return !!form.pdfFile;
    return true;
  }, [step, form]);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("documentType", form.documentType);
      formData.append("abstract", form.abstract);
      formData.append("guideName", form.guideName);
      formData.append("authors", JSON.stringify(form.coAuthors));
      if (form.pdfFile) formData.append("pdfFile", form.pdfFile);
      if (form.wordFile) formData.append("wordFile", form.wordFile);

      // Simulate API call
      await new Promise(r => setTimeout(r, 2000));
      
      toast.success("Research paper submitted successfully!", {
        description: "Your paper is under review by our team."
      });
      onSubmitSuccess();
    } catch {
      toast.error("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicators = () => (
    <div className="flex items-center justify-between mb-12 relative max-w-2xl mx-auto px-4">
      {/* Progress Line */}
      <div className="absolute top-1/2 left-12 right-12 h-[2px] bg-muted -translate-y-1/2 z-0">
        <motion.div 
            className="h-full bg-primary origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: (step - 1) / (steps.length - 1) }}
        />
      </div>

      {steps.map((s, i) => {
        const isCompleted = step > i + 1;
        const isActive = step === i + 1;

        return (
          <div key={s} className="flex flex-col items-center gap-2 relative z-10 w-24">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                isCompleted 
                  ? "bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : isActive 
                  ? "bg-background border-primary text-primary scale-110 shadow-xl" 
                  : "bg-background border-muted text-muted-foreground"
              )}
            >
              {isCompleted ? <Check className="h-5 w-5" /> : <span>{i + 1}</span>}
            </div>
            <span className={cn(
                "text-[10px] uppercase font-bold tracking-widest text-center transition-colors",
                isActive ? "text-primary" : "text-muted-foreground"
            )}>
              {s}
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-4">
      {renderStepIndicators()}

      <div className="bg-card/40 backdrop-blur-md border rounded-3xl p-8 shadow-2xl shadow-primary/5 min-h-[500px] flex flex-col justify-between overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step === 1 && (
              <div className="space-y-8">
                <div className="grid gap-8">
                  <div className="grid gap-3">
                    <Label className="text-sm font-bold tracking-wide uppercase text-muted-foreground">Paper Title</Label>
                    <Input
                      placeholder="e.g. Deep Learning in Bio-Medical Image Processing"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="h-14 rounded-xl border-2 focus:border-primary/50 text-lg transition-all"
                    />
                  </div>

                  <div className="grid gap-3">
                    <div className="flex items-center justify-between">
                        <Label className="text-sm font-bold tracking-wide uppercase text-muted-foreground">Abstract</Label>
                        <span className={cn(
                            "text-xs font-mono px-2 py-1 rounded bg-muted/50",
                            form.abstract.length < 100 ? "text-red-500" : "text-green-500"
                        )}>
                            {form.abstract.length}/100+ chars
                        </span>
                    </div>
                    <Textarea
                      placeholder="Summarize your work here (min 100 characters)..."
                      value={form.abstract}
                      onChange={(e) => setForm({ ...form, abstract: e.target.value })}
                      className="min-h-[180px] rounded-2xl border-2 focus:border-primary/50 text-base leading-relaxed p-4"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="grid gap-3">
                      <Label className="text-sm font-bold tracking-wide uppercase text-muted-foreground">Co-Authors</Label>
                      <div className="relative group">
                          <Input
                            placeholder="Type name and press Enter"
                            value={authorInput}
                            onChange={(e) => setAuthorInput(e.target.value)}
                            onKeyDown={handleAddAuthor}
                            className="h-12 rounded-xl pr-12 border-2 focus:border-primary/50 group-hover:shadow-sm transition-all"
                          />
                          <Plus className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50 group-hover:text-primary transition-colors cursor-pointer" onClick={() => handleAddAuthor({key: 'Enter', preventDefault: () => {}, target: {value: authorInput}})} />
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2 min-h-8">
                        {form.coAuthors.map((author) => (
                          <Badge
                            key={author}
                            variant="secondary"
                            className="h-8 pl-3 pr-1 py-0 flex items-center gap-1 rounded-lg bg-primary/5 text-primary border-primary/20 animate-in zoom-in duration-200"
                          >
                            <span className="font-medium">{author}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 rounded-md hover:bg-primary/10 hover:text-primary p-0"
                              onClick={() => removeAuthor(author)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-3">
                      <Label className="text-sm font-bold tracking-wide uppercase text-muted-foreground">Guide Name</Label>
                      <Input
                        placeholder="Name of your mentor/guide"
                        value={form.guideName}
                        onChange={(e) => setForm({ ...form, guideName: e.target.value })}
                        className="h-12 rounded-xl border-2 focus:border-primary/50 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-sm font-bold tracking-wide uppercase text-muted-foreground">Main Document (PDF) <span className="text-red-500">*</span></Label>
                    <div
                      {...getPdfProps()}
                      className={cn(
                        "h-64 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 gap-4",
                        form.pdfFile 
                          ? "border-primary bg-primary/5 ring-4 ring-primary/5" 
                          : "border-muted-foreground/20 hover:border-primary/50 hover:bg-muted/30"
                      )}
                    >
                      <input {...getPdfInput()} />
                      {form.pdfFile ? (
                        <div className="text-center p-6 animate-in zoom-in duration-300">
                          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground mx-auto mb-4 shadow-xl shadow-primary/20">
                            <FileCheck className="h-8 w-8" />
                          </div>
                          <p className="font-bold text-primary truncate max-w-[200px]">{form.pdfFile.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{(form.pdfFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                      ) : (
                        <div className="text-center group">
                          <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center text-muted-foreground mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                            <Upload className="h-8 w-8" />
                          </div>
                          <p className="font-bold text-foreground tracking-tight">Drop your PDF here</p>
                          <p className="text-xs text-muted-foreground mt-1">or click to browse (Max 20MB)</p>
                        </div>
                      )}
                    </div>
                    {form.pdfFile && (
                        <Button variant="ghost" className="w-full h-8 text-xs text-muted-foreground hover:text-destructive" onClick={(e) => {e.stopPropagation(); setForm({...form, pdfFile: null})}}>
                            <Trash2 className="h-3 w-3 mr-2" /> Remove file
                        </Button>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-bold tracking-wide uppercase text-muted-foreground">Word Document <span className="text-muted-foreground/50 text-[10px] normal-case">(Optional)</span></Label>
                    <div
                      {...getWordProps()}
                      className={cn(
                        "h-64 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 gap-4",
                        form.wordFile 
                          ? "border-blue-500 bg-blue-500/5 ring-4 ring-blue-500/5" 
                          : "border-muted-foreground/20 hover:border-blue-500/50 hover:bg-muted/30"
                      )}
                    >
                      <input {...getWordInput()} />
                      {form.wordFile ? (
                        <div className="text-center p-6 animate-in zoom-in duration-300">
                          <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl shadow-blue-500/20">
                            <FileCheck className="h-8 w-8" />
                          </div>
                          <p className="font-bold text-blue-600 truncate max-w-[200px]">{form.wordFile.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{(form.wordFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                      ) : (
                        <div className="text-center group">
                          <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center text-muted-foreground mx-auto mb-4 group-hover:scale-110 group-hover:bg-blue-500/10 group-hover:text-blue-500 transition-all duration-300">
                            <FileText className="h-8 w-8" />
                          </div>
                          <p className="font-bold text-foreground tracking-tight">Drop Word doc here</p>
                          <p className="text-xs text-muted-foreground mt-1">DOC/DOCX files (Max 20MB)</p>
                        </div>
                      )}
                    </div>
                    {form.wordFile && (
                        <Button variant="ghost" className="w-full h-8 text-xs text-muted-foreground hover:text-destructive" onClick={(e) => {e.stopPropagation(); setForm({...form, wordFile: null})}}>
                            <Trash2 className="h-3 w-3 mr-2" /> Remove file
                        </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">Title & Type</h4>
                      <div className="flex items-start gap-4">
                        <StatusBadge status={form.documentType} className="mt-1" />
                        <h3 className="text-xl font-bold">{form.title}</h3>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">Abstract</h4>
                      <p className="text-sm text-foreground/80 leading-relaxed bg-muted/30 p-4 rounded-2xl border">
                        {form.abstract}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">Co-Authors</h4>
                        <div className="flex flex-wrap gap-1">
                          {form.coAuthors.length > 0 ? form.coAuthors.map(a => <Badge key={a} variant="outline" className="rounded-md">{a}</Badge>) : <span className="text-sm text-muted-foreground">Self only</span>}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">Guide</h4>
                        <p className="text-sm font-medium">{form.guideName || "N/A"}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="p-6 rounded-2xl border bg-muted/20">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Files to upload</h4>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                            <FileCheck className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold truncate">{form.pdfFile.name}</p>
                            <p className="text-[10px] text-muted-foreground">PDF Main Document</p>
                          </div>
                        </div>
                        {form.wordFile && (
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500">
                              <FileCheck className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold truncate">{form.wordFile.name}</p>
                              <p className="text-[10px] text-muted-foreground">Word Attachment</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-amber-900 leading-none">Standard Review</p>
                                <p className="text-[10px] text-amber-800/70 leading-relaxed font-medium">Your submission will be processed by our editorial team. Response time: 3-5 working days.</p>
                            </div>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex items-center justify-between pt-8 border-t border-primary/5">
          <Button
            variant="ghost"
            onClick={step === 1 ? onCancel : () => setStep(step - 1)}
            disabled={loading}
            className="rounded-full px-6 h-12"
          >
            {step === 1 ? (
              "Cancel"
            ) : (
              <span className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" /> Go Back
              </span>
            )}
          </Button>

          <Button
            onClick={step === 3 ? handleSubmit : () => setStep(step + 1)}
            disabled={!canGoNext || loading}
            className={cn(
                "rounded-full px-10 h-12 relative overflow-hidden group shadow-lg shadow-primary/20",
                loading && "bg-primary/80"
            )}
          >
            {loading ? (
                <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                </div>
            ) : step === 3 ? (
              <span className="flex items-center gap-2 font-bold tracking-tight">
                Submit Research <Check className="h-5 w-5" />
              </span>
            ) : (
              <span className="flex items-center gap-2 font-bold tracking-tight">
                Next Step <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResearchSubmitForm;