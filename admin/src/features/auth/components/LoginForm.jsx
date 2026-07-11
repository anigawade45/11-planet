import React from 'react';
import { Mail, Lock, EyeOff, Eye, Loader2, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const LoginForm = ({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  isLoading,
  handleSubmit
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-6 relative">
      <div className="space-y-2 group/field">
        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2 group-focus-within/field:text-primary transition-colors">Commander Email</label>
        <div className="relative">
          <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50 group-focus-within/field:text-primary transition-colors z-10" />
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@11planet.com"
            className="pl-14 h-14 bg-black/5 dark:bg-white/5 border-transparent focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-2xl text-foreground dark:text-white placeholder:text-muted-foreground/40 transition-all text-sm font-bold shadow-inner"
            required
          />
        </div>
      </div>

      <div className="space-y-2 group/field">
        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2 group-focus-within/field:text-primary transition-colors">Access Key</label>
        <div className="relative">
          <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50 group-focus-within/field:text-primary transition-colors z-10" />
          <Input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            autoComplete="current-password"
            className="pl-14 pr-14 h-14 bg-black/5 dark:bg-white/5 border-transparent focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-2xl text-foreground dark:text-white placeholder:text-muted-foreground/40 transition-all text-sm font-bold shadow-inner"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground dark:hover:text-white transition-colors z-10"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-14 mt-4 rounded-2xl bg-linear-to-r from-dsb-2 via-primary to-neon-cyan hover:scale-[1.02] text-white font-black text-sm uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(0,224,255,0.3)] hover:shadow-[0_15px_40px_rgba(0,224,255,0.5)] active:scale-95 transition-all relative overflow-hidden group/btn border-none"
      >
        <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite] pointer-events-none" />
        {isLoading ? (
          <div className="flex items-center gap-3 relative z-10">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Authorizing...</span>
          </div>
        ) : (
          <span className="relative z-10 flex items-center gap-2">
            Establish Connection <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
          </span>
        )}
      </Button>
    </form>
  );
};

export default LoginForm;
