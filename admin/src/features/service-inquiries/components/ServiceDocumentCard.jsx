import React from 'react';
import { Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServiceDocumentCard = ({ documentPath, documentName }) => {
  return (
    <div className="unified-card p-6 space-y-4" id="service-document-card">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
        Reference Document / Wireframes
      </span>
      {documentPath ? (
        <div className="space-y-4">
          <div className="border border-border rounded-xl overflow-hidden bg-muted h-[450px]">
            <iframe 
              src={`https://docs.google.com/gview?url=${encodeURIComponent(documentPath)}&embedded=true`} 
              width="100%" 
              height="100%" 
              title="PDF Viewer" 
              className="border-0" 
            />
          </div>
          <Button 
            variant="outline" 
            className="w-full h-11 gap-2 border-primary/20 hover:bg-primary/5 text-primary rounded-xl font-bold"
            onClick={() => window.open(documentPath, '_blank')}
            id="open-download-document-btn"
          >
            <Download className="w-4 h-4" /> Open/Download Document Externally ({documentName || "document"})
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-48 border border-dashed border-border rounded-xl bg-muted/20">
          <FileText className="w-10 h-10 text-muted-foreground mb-2 opacity-55" />
          <span className="text-sm text-muted-foreground">No reference document attached</span>
        </div>
      )}
    </div>
  );
};

export default ServiceDocumentCard;
