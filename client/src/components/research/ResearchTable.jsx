import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import { Eye, Trash2, Download, FileText, AlertCircle } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { cn } from "@/lib/utils";

const ResearchTable = ({ submissions, loading, onDelete, onDownload, onSwitchTab }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (!submissions || submissions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-64 h-64 mb-8 bg-muted/20 rounded-full flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-full animate-ping group-hover:animate-none" />
            <FileText className="w-24 h-24 text-muted-foreground group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="text-2xl font-bold mb-2">No submissions yet</h3>
        <p className="text-muted-foreground max-w-sm mb-8">
          You haven't submitted any research documents. Start by submitting your first one!
        </p>
        <Button onClick={() => onSwitchTab('submit-new')} className="rounded-full px-8 h-12 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
          Submit First Document
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card/30 backdrop-blur-sm overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="px-6 py-4 font-semibold text-sm">Title</th>
              <th className="px-6 py-4 font-semibold text-sm">Type</th>
              <th className="px-6 py-4 font-semibold text-sm">Date</th>
              <th className="px-6 py-4 font-semibold text-sm">Status</th>
              <th className="px-6 py-4 font-semibold text-sm text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {submissions.map((item) => (
              <tr key={item._id} className="hover:bg-muted/30 transition-colors group">
                <TableCell className="px-6 py-4 font-medium max-w-[300px]">
                  <span className="block truncate" title={item.title}>
                    {truncate(item.title, 40)}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Badge variant="secondary" className="font-normal bg-primary/5 text-primary hover:bg-primary/10 border-primary/20">
                    {item.documentType}
                  </Badge>
                </TableCell>
                <TableCell className="px-6 py-4 text-muted-foreground">
                  {formatDate(item.createdAt)}
                </TableCell>
                <TableCell className="px-6 py-4">
                  <StatusBadge status={item.status} />
                </TableCell>
                <TableCell className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </SheetTrigger>
                      <SheetContent className="sm:max-w-md border-l border-primary/10 bg-background/95 backdrop-blur-md">
                        <SheetHeader className="pb-6 border-b">
                          <SheetTitle className="text-2xl font-bold tracking-tight">{item.title}</SheetTitle>
                          <SheetDescription className="mt-2 text-primary font-medium flex items-center gap-2">
                             <Badge variant="outline">{item.documentType}</Badge>
                             <span className="text-xs text-muted-foreground">• {formatDate(item.createdAt)}</span>
                          </SheetDescription>
                        </SheetHeader>
                        <div className="mt-8 space-y-8">
                          <section>
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Abstract</h4>
                            <p className="text-sm leading-relaxed text-foreground/80 bg-muted/30 p-4 rounded-xl border">
                              {item.abstract}
                            </p>
                          </section>
                          
                          <div className="grid grid-cols-2 gap-8">
                            <section>
                              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Authors</h4>
                              <p className="text-sm font-medium">{item.authors?.join(", ") || "N/A"}</p>
                            </section>
                            <section>
                              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Guide</h4>
                              <p className="text-sm font-medium">{item.guideName || "N/A"}</p>
                            </section>
                          </div>

                          <section className="pt-6 border-t">
                            <Button 
                                onClick={() => onDownload(item.pdfUrl)} 
                                className="w-full h-12 rounded-xl group relative overflow-hidden"
                            >
                              <div className="absolute inset-0 bg-linear-to-r from-violet-600 to-indigo-600 group-hover:opacity-90 active:scale-95 transition-all" />
                              <span className="relative flex items-center justify-center gap-2">
                                <Download className="h-5 w-5" />
                                Download Document (PDF)
                              </span>
                            </Button>
                          </section>
                        </div>
                      </SheetContent>
                    </Sheet>

                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary"
                        onClick={() => onDownload(item.pdfUrl)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>

                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 rounded-full hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => {
                            if(window.confirm("Are you sure you want to delete this submission?")) {
                                onDelete(item._id);
                            }
                        }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResearchTable;