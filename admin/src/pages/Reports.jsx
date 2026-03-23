import React from 'react';
import { BarChart3, Download, Filter, FileSpreadsheet, FileJson, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Reports = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground italic">Generate and download ecosystem insights.</p>
        </div>
        <Button className="rounded-xl h-11 gap-2 shadow-lg shadow-primary/20">
          <Filter className="w-4 h-4" /> Advanced Filter
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: 'User Growth Report', icon: FileSpreadsheet, type: 'CSV' },
          { title: 'Internship Performance', icon: FileBarChart, type: 'Excel' },
          { title: 'Application Analytics', icon: FileJson, type: 'JSON' },
        ].map((report, i) => (
          <div key={i} className="bg-card border border-border rounded-[32px] p-8 shadow-sm flex flex-col items-center text-center group hover:scale-[1.02] transition-all">
            <div className="w-16 h-16 rounded-3xl bg-muted/50 flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
              <report.icon className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold mb-2">{report.title}</h3>
            <p className="text-sm text-muted-foreground mb-6">Aggregate data for the last 30 days including trends and anomalies.</p>
            <Button variant="outline" className="w-full h-11 rounded-xl gap-2 font-bold group-hover:bg-primary group-hover:text-white transition-all">
              <Download className="w-4 h-4" /> Download {report.type}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Simple Fallback Icon
const FileBarChart = BarChart3;

export default Reports;
