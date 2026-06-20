import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUpVerificationForm({
  code,
  setCode,
  loading,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="flex justify-center">
        <Input
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="000000"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          className="w-full max-w-[220px] h-16 text-center text-3xl font-black tracking-[0.4em] focus:ring-8 focus:ring-primary/5 transition-all"
          autoFocus
        />
      </div>
      <Button
        disabled={loading || code.length < 6}
        className="w-full h-12 rounded-xl bg-[#6c96a2] text-white font-black text-sm uppercase tracking-widest shadow-lg"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Identity"}
      </Button>
    </form>
  );
}
