import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Phone, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import ContactStatusBadge from '@/components/shared/ContactStatusBadge';

const CustomProjectTable = ({ data, onViewDetails }) => {
  return (
    <Table className="min-w-[1000px] w-full">
      <TableHeader className="bg-muted/20 border-b border-border/50">
        <TableRow className="hover:bg-transparent">
          <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Student Info</TableHead>
          <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Domain</TableHead>
          <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Project Idea</TableHead>
          <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Date</TableHead>
          <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Status</TableHead>
          <TableHead className="text-right font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map(item => (
          <TableRow key={item._id} className="hover:bg-primary/5 border-border/30 group transition-colors">
            <TableCell className="py-4 px-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center font-black text-primary text-sm shadow-inner">
                  {item.student1Name?.charAt(0) || 'S'}
                </div>
                <div>
                  <p className="font-black text-foreground text-sm leading-tight">{item.student1Name}</p>
                  <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                    <Phone className="w-3 h-3 text-primary/70" />
                    <span className="text-xs font-bold">{item.student1Contact || "N/A"}</span>
                  </div>
                </div>
              </div>
            </TableCell>
            <TableCell className="py-4 px-6">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-lg font-black text-[10px] uppercase tracking-widest truncate max-w-[150px]">
                {item.domain}
              </Badge>
            </TableCell>
            <TableCell className="py-4 px-6">
              <p className="text-sm font-semibold text-foreground/80 max-w-[250px] truncate" title={item.projectIdea}>
                {item.projectIdea}
              </p>
            </TableCell>
            <TableCell className="py-4 px-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs font-bold text-foreground/80">{formatDate(item.createdAt)}</span>
              </div>
            </TableCell>
            <TableCell className="py-4 px-6">
              <ContactStatusBadge status={item.contactStatus} />
            </TableCell>
            <TableCell className="py-4 px-6 text-right">
              <Button 
                variant="outline" 
                onClick={() => onViewDetails(item)}
                className="rounded-xl h-9 text-[10px] font-black uppercase tracking-[0.2em] border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                View
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default CustomProjectTable;
