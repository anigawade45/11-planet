import React, { useState } from 'react';
import '@/styles/shared/DataTable.css';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  Search,
  Loader2 
} from "lucide-react";
import { cn } from "@/lib/utils";

const DataTable = ({ 
  columns, 
  data = [], 
  loading = false, 
  searchable = true, 
  onSearch, 
  pagination = true,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className
}) => {
  const [sortConfig, setSortConfig] = useState(null);

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = React.useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  return (
    <div className={cn("space-y-6", className)}>
      {/* Search Bar */}
      {searchable && (
        <div className="relative max-w-sm group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-neon-cyan transition-colors" />
          <Input
            placeholder="Search Intelligence..."
            onChange={(e) => onSearch && onSearch(e.target.value)}
            className="pl-12 h-14 rounded-2xl bg-white/5 dark:bg-dsb-1/50 backdrop-blur-xl border-white/10 focus:border-neon-cyan/50 focus:ring-neon-cyan/10 transition-all font-bold uppercase tracking-widest text-[10px]"
          />
        </div>
      )}

      {/* Table Container */}
      <div className="rounded-3xl border border-border dark:border-white/5 bg-card/60 dark:bg-card/20 backdrop-blur-3xl overflow-hidden shadow-2xl">
        <Table>
          <TableHeader className="bg-muted/50 dark:bg-white/5">
            <TableRow className="hover:bg-transparent border-border dark:border-white/5">
              {columns.map((col) => (
                <TableHead 
                  key={col.key} 
                  className={cn(
                    "h-14 py-4 px-6 text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground dark:text-cs/60",
                    col.sortable && "cursor-pointer select-none hover:text-primary dark:hover:text-neon-cyan transition-colors"
                  )}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                    {col.sortable && (
                      <div className="flex flex-col gap-0.5 opacity-30 group-hover:opacity-100">
                        <ArrowUpDown className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i} className="border-border dark:border-white/5">
                  {columns.map((col) => (
                    <TableCell key={col.key} className="py-6 px-6">
                      <div className="h-4 w-full bg-muted dark:bg-white/5 animate-pulse rounded-lg" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : sortedData.length > 0 ? (
              sortedData.map((row, i) => (
                <TableRow key={i} className="group hover:bg-muted/30 dark:hover:bg-white/5 border-border dark:border-white/5 transition-all duration-300">
                  {columns.map((col) => (
                    <TableCell key={col.key} className="py-6 px-6 text-sm font-bold tracking-tight text-foreground/80 group-hover:text-foreground">
                      {col.render ? col.render(row) : row[col.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-60 text-center text-muted-foreground/60 font-black uppercase tracking-widest text-xs italic">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                      <Search className="w-8 h-8 opacity-20" />
                    </div>
                    No records in the current orbit
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-4">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cs/50">
            Sector <span className="text-neon-cyan">{currentPage}</span> of <span className="text-foreground">{totalPages}</span>
          </p>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1 || loading}
              onClick={() => onPageChange && onPageChange(currentPage - 1)}
              className="rounded-xl h-11 w-11 p-0 border-white/10 hover:bg-white/5 hover:text-neon-cyan transition-all"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages || loading}
              onClick={() => onPageChange && onPageChange(currentPage + 1)}
              className="rounded-xl h-11 w-11 p-0 border-white/10 hover:bg-white/5 hover:text-neon-cyan transition-all"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
