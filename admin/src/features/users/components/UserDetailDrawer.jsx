import React from 'react';
import { Calendar, ShieldAlert, Trash2, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { getUserInitials } from '@/lib/utils';

const UserDetailDrawer = ({ isOpen, onOpenChange, selectedUser, handleStatusChange }) => {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md border-l border-border bg-background/95 backdrop-blur-xl">
        <SheetHeader className="space-y-4 mb-8">
          <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-primary to-bs flex items-center justify-center mx-auto shadow-xl shadow-primary/20">
            <span className="text-2xl font-bold text-white uppercase">
              {getUserInitials(selectedUser?.name)}
            </span>
          </div>
          <div className="text-center">
            <SheetTitle className="text-2xl font-bold">{selectedUser?.name}</SheetTitle>
            <SheetDescription className="text-sm font-medium">{selectedUser?.email}</SheetDescription>
          </div>
        </SheetHeader>

        <div className="space-y-6 py-4">
          <div className="p-4 rounded-2xl bg-muted/30 border border-border/50">
            <p className="text-[10px] uppercase font-black text-muted-foreground mb-1">Joined Date</p>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold">{selectedUser?.joined}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Admin Actions</h4>
            <div className="grid gap-2">
              <Button
                variant="outline"
                className="w-full justify-start h-12 rounded-xl hover:bg-primary/5 hover:text-primary transition-all"
                onClick={() => toast.info('Promotion pending...')}
              >
                <ShieldAlert className="w-4 h-4 mr-3" /> Make Administrator
              </Button>
              {selectedUser?.status === 'Active' ? (
                <Button
                  variant="destructive"
                  className="w-full justify-start h-12 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-600 hover:text-white border-none transition-all shadow-none"
                  onClick={() => handleStatusChange('Banned')}
                >
                  <Trash2 className="w-4 h-4 mr-3" /> Ban Account
                </Button>
              ) : (
                <Button
                  className="w-full justify-start h-12 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
                  onClick={() => handleStatusChange('Active')}
                >
                  <UserCheck className="w-4 h-4 mr-3" /> Reactivate Account
                </Button>
              )}
            </div>
          </div>
        </div>

        <SheetFooter className="absolute bottom-6 left-6 right-6">
          <Button variant="ghost" className="w-full h-12 rounded-xl" onClick={() => onOpenChange(false)}>Close</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default UserDetailDrawer;
