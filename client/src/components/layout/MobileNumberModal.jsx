import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars

export default function MobileNumberModal() {
  const { updateProfile } = useAuth();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, "");
    
    if (cleanPhone.length !== 10) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    try {
      const formattedPhone = `+91${cleanPhone}`;
      const result = await updateProfile({ contactNo: formattedPhone });
      if (result.success) {
        toast.success("Phone number verified successfully!");
      } else {
        toast.error(result.error || "Failed to update profile.");
      }
    } catch {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50000 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-xl pointer-events-none"
        />

        {/* Modal body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="relative w-full max-w-md bg-card/60 backdrop-blur-2xl border border-border/50 rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center overflow-hidden"
        >
          {/* Glowing orbital design accent */}
          <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-afb/5 blur-3xl pointer-events-none" />

          {/* Shield Icon Badge */}
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 animate-pulse">
            <ShieldCheck size={32} />
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-foreground tracking-tight mb-2 uppercase leading-none">
            Verification Required
          </h2>
          <p className="text-muted-foreground text-sm font-medium leading-relaxed mb-8">
            Complete your account setup. Enter your mobile number to verify your identity and receive project details.
          </p>

          <form onSubmit={handleSubmit} className="w-full space-y-5 relative z-10">
            <div className="space-y-2 text-left">
              <Label className="text-[11px] uppercase tracking-wider font-bold opacity-60 ml-1">
                Mobile Number
              </Label>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none pr-2 border-r border-[#6c96a2]/20">
                  <Phone className="w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <span className="text-xs font-black text-foreground">+91</span>
                </div>
                <Input
                  type="tel"
                  inputMode="numeric"
                  placeholder="9876543210"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  className="pl-16 h-12 text-base font-bold rounded-xl bg-secondary/30 border-border/50 focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading || phone.length !== 10}
              className="w-full h-12 rounded-xl bg-[#6c96a2] hover:bg-[#6c96a2]/90 text-white font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-[#6c96a2]/20 transition-all active:scale-[0.98]"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mx-auto" />
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Complete Setup <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
