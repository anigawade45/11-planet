import React, { useState, useRef } from 'react';
import '@/styles/shared/ImageUpload.css';

import { Upload, X, FileImage, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const ImageUpload = ({ value, onChange, label = "Upload Image", description = "PNG, JPG or WebP (Max 2MB)" }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error('File size must be less than 2MB.');
      return;
    }

    setIsLoading(true);
    // Simulate upload
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const fakeUrl = URL.createObjectURL(file);
      onChange(fakeUrl);
      toast.success('Image uploaded successfully!');
    } catch (error) {
      toast.error('Failed to upload image.');
    } finally {
      setIsLoading(false);
    }
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div className="space-y-4 w-full">
      <div className="flex flex-col gap-1">
        <label className="text-sm font-bold tracking-tight text-foreground ml-1">{label}</label>
        {description && <p className="text-xs text-muted-foreground ml-1 italic">{description}</p>}
      </div>

      {value ? (
        <div className="relative group w-full aspect-video rounded-[32px] overflow-hidden border-2 border-border shadow-md">
          <img src={value} alt="Preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
            <Button 
              variant="destructive" 
              size="icon" 
              className="rounded-2xl h-12 w-12 shadow-xl"
              onClick={() => onChange('')}
            >
              <X className="w-6 h-6" />
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "relative w-full aspect-video rounded-[32px] border-2 border-dashed flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-300",
            isDragging 
              ? "border-primary bg-primary/5 scale-[1.01]" 
              : "border-border hover:border-primary/50 hover:bg-muted/30"
          )}
        >
          <input 
            type="file" 
            className="hidden" 
            ref={fileInputRef} 
            accept="image/*" 
            onChange={(e) => handleFile(e.target.files[0])} 
          />
          
          <div className="w-16 h-16 rounded-3xl bg-muted/50 flex items-center justify-center transition-transform group-hover:scale-110">
            {isLoading ? (
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            ) : (
              <Upload className="w-8 h-8 text-muted-foreground" />
            )}
          </div>
          
          <div className="text-center">
            <p className="text-sm font-bold">Click to upload or drag and drop</p>
            <p className="text-[10px] text-muted-foreground uppercase font-black mt-1">Maximum file size 2MB</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
