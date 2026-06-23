import React from 'react';
import { Shield } from 'lucide-react';

const SecurityCard = () => {
  return (
    <div className="unified-card p-6 cursor-pointer group" id="security-card">
      <Shield className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
      <h4 className="text-sm font-black uppercase tracking-wider mb-2">Security & Access</h4>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">Update password, manage 2FA settings, and review active login sessions across devices.</p>
      <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
        <div className="w-3/4 h-full bg-emerald-500 rounded-full" />
      </div>
      <p className="text-[8px] font-black uppercase tracking-widest text-emerald-500 mt-2 text-right">High Security</p>
    </div>
  );
};

export default SecurityCard;
