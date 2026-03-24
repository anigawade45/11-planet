import React from 'react';
import '@/styles/shared/ConfirmDialog.css';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Info, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ConfirmDialog = ({ 
  open, 
  onOpenChange, 
  title = "Are you sure?", 
  description = "This action cannot be undone.", 
  onConfirm, 
  confirmText = "Continue", 
  cancelText = "Cancel", 
  variant = "default",
  loading = false
}) => {
  const getIcon = () => {
    switch (variant) {
      case 'destructive': return <Trash2 className="w-10 h-10 text-rose-500" />;
      case 'warning': return <AlertTriangle className="w-10 h-10 text-amber-500" />;
      default: return <Info className="w-10 h-10 text-primary" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] rounded-[32px] p-8 border-border bg-background/95 backdrop-blur-xl">
        <DialogHeader className="items-center text-center space-y-4">
          <div className={cn(
            "w-20 h-20 rounded-3xl flex items-center justify-center mb-2 shadow-lg",
            variant === 'destructive' ? "bg-rose-500/10 shadow-rose-500/10" : 
            variant === 'warning' ? "bg-amber-500/10 shadow-amber-500/10" : 
            "bg-primary/10 shadow-primary/10"
          )}>
            {getIcon()}
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight">{title}</DialogTitle>
          <DialogDescription className="text-base text-muted-foreground font-medium">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center gap-3 mt-6">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
            className="flex-1 h-12 rounded-2xl font-bold border-border hover:bg-muted"
            disabled={loading}
          >
            {cancelText}
          </Button>
          <Button 
            variant={variant === 'destructive' ? 'destructive' : 'default'}
            onClick={onConfirm}
            className={cn(
              "flex-1 h-12 rounded-2xl font-bold transition-all shadow-lg",
              variant === 'destructive' ? "bg-rose-500 hover:bg-rose-600 shadow-rose-500/20" : 
              "bg-primary hover:bg-primary/90 shadow-primary/20"
            )}
            disabled={loading}
          >
            {loading ? "Processing..." : confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;
