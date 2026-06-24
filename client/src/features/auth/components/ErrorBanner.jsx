import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export default function ErrorBanner({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3 text-xs font-semibold leading-relaxed"
    >
      <AlertCircle className="w-4 h-4 shrink-0" />
      {message}
    </motion.div>
  );
}
