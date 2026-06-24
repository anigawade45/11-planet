import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";

export default function OAuthButton({ onClick, label = "Continue with Google", title = "Sign in with Google" }) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      className="w-full rounded-lg border-[#6c96a2]/20 hover:bg-[#6c96a2]/5 h-9 flex items-center justify-center gap-2"
      title={title}
    >
      <FcGoogle className="w-4 h-4" />
      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{label}</span>
    </Button>
  );
}
