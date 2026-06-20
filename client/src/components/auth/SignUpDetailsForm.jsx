import { Mail, Lock, User, Phone, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignUpDetailsForm({
  username,
  setUsername,
  emailAddress,
  setEmailAddress,
  password,
  setPassword,
  contactNo,
  setContactNo,
  loading,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3.5">
        <div className="space-y-1.5 md:col-span-1">
          <Label htmlFor="username" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Username</Label>
          <div className="relative group">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input id="username" placeholder="Explorer" required value={username} onChange={(e) => setUsername(e.target.value)} className="pl-9 h-9 text-sm rounded-lg" />
          </div>
        </div>

        <div className="space-y-1.5 md:col-span-1">
          <Label htmlFor="email" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Email</Label>
          <div className="relative group">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input id="email" type="email" placeholder="alex@sci.org" required value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} className="pl-9 h-9 text-sm rounded-lg" />
          </div>
        </div>

        <div className="space-y-1.5 md:col-span-1">
          <Label htmlFor="password" className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Password</Label>
          <div className="relative group">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input id="password" type="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9 h-9 text-sm rounded-lg" />
          </div>
        </div>

        <div className="space-y-1.5 md:col-span-1">
          <Label className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">Contact No</Label>
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none pr-2 border-r border-[#6c96a2]/20">
              <Phone className="w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <span className="text-xs font-black text-foreground">+91</span>
            </div>
            <Input type="tel" inputMode="numeric" placeholder="9876..." required maxLength={10} value={contactNo} onChange={(e) => setContactNo(e.target.value.replace(/\D/g, ""))} className="pl-16 h-9 text-sm rounded-lg" />
          </div>
        </div>

        <div id="clerk-captcha" className="md:col-span-2 flex justify-center"></div>
      </div>

      <Button disabled={loading} className="w-full h-10 rounded-lg bg-[#6c96a2] hover:bg-[#6c96a2]/90 text-white font-black text-xs uppercase tracking-[0.2em] shadow-lg transition-all active:scale-[0.98]">
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span className="flex items-center justify-center gap-2">Continue Session <ArrowRight className="w-3.5 h-3.5" /></span>}
      </Button>
    </form>
  );
}
