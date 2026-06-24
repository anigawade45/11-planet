import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignInForm({
  emailAddress,
  setEmailAddress,
  password,
  setPassword,
  loading,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-3.5">
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Email Address</Label>
          <div className="relative group">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              id="email"
              type="email"
              placeholder="alex@sci.org"
              required
              value={emailAddress}
              onChange={(e) => setEmailAddress(e.target.value)}
              className="pl-9 h-9 text-sm rounded-lg"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Password</Label>
          <div className="relative group">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-9 h-9 text-sm rounded-lg"
            />
          </div>
        </div>
      </div>

      <Button
        disabled={loading}
        className="w-full h-10 rounded-lg bg-[#6c96a2] hover:bg-[#6c96a2]/90 text-white font-black text-xs uppercase tracking-[0.2em] shadow-lg transition-all active:scale-[0.98]"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <span className="flex items-center justify-center gap-2">
            Login Session <ArrowRight className="w-3.5 h-3.5" />
          </span>
        )}
      </Button>
    </form>
  );
}
