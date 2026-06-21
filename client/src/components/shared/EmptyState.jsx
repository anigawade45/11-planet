import React from 'react';
import { FileText } from 'lucide-react';
import { Button } from '../ui/button';

export function EmptyState({ 
  title = "No Items Found", 
  description = "There is currently no data listed in this category.", 
  actionText, 
  onAction,
  Icon = FileText
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[350px] bg-card/25 rounded-3xl border border-dashed border-border/50 text-center p-8 max-w-lg mx-auto transition-all animate-in fade-in duration-500">
      <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 text-primary mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-black uppercase tracking-wider text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2 max-w-md leading-relaxed">{description}</p>
      {actionText && onAction && (
        <Button 
          variant="outline" 
          onClick={onAction}
          className="mt-6 rounded-xl border-primary/20 hover:bg-primary/5 text-primary uppercase font-black tracking-widest text-[10px] h-10 px-6"
        >
          {actionText}
        </Button>
      )}
    </div>
  );
}
export default EmptyState;
