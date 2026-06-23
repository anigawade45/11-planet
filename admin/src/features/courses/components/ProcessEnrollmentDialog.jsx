import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ProcessEnrollmentDialog = ({
  open,
  onOpenChange,
  selectedEnrollment,
  actionStatus,
  adminMessage,
  setAdminMessage,
  submitting,
  onConfirm
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Process Enrollment Request</DialogTitle>
          <DialogDescription>
            Update student <span className="font-bold">{selectedEnrollment?.fullName}</span>'s status for the course <span className="font-bold">{selectedEnrollment?.courseId?.title}</span> to <span className={cn("font-bold uppercase", actionStatus === 'Approved' ? "text-emerald-500" : "text-rose-500")}>{actionStatus}</span>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 my-4">
          <div className="space-y-2">
            <Label htmlFor="admin-message" className="font-bold text-xs uppercase tracking-wider text-muted-foreground">Notification Message</Label>
            <textarea
              id="admin-message"
              className="flex min-h-24 w-full rounded-xl border border-border bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all font-semibold"
              placeholder="Type a message or instruction for the student (will show on their dashboard)..."
              value={adminMessage}
              onChange={(e) => setAdminMessage(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="sm:justify-end gap-2 pt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={submitting}
            className="rounded-xl font-bold"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={submitting}
            className={cn(
              "rounded-xl font-bold text-white shadow-md transition-all",
              actionStatus === 'Approved'
                ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/10"
                : "bg-rose-600 hover:bg-rose-700 shadow-rose-600/10"
            )}
          >
            {submitting ? 'Processing...' : 'Confirm'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProcessEnrollmentDialog;
