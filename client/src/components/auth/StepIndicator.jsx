import { Fragment } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function StepIndicator({ current, steps }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-6">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <Fragment key={i}>
            <div className="flex flex-col items-center gap-1">
              <motion.div
                animate={{
                  background: done
                    ? "var(--afb)"
                    : active
                      ? "var(--bs)"
                      : "rgba(57,104,122,0.15)",
                  scale: active ? 1.1 : 1,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                className="w-7 h-7 rounded-full flex items-center justify-center border"
                style={{
                  borderColor:
                    done || active ? "var(--afb)" : "rgba(57,104,122,0.3)",
                }}
              >
                {done ? (
                  <Check className="w-3.5 h-3.5 text-white" />
                ) : (
                  <span
                    className="text-[10px] font-black"
                    style={{ color: active ? "white" : "var(--bs)" }}
                  >
                    {i + 1}
                  </span>
                )}
              </motion.div>
              <span
                className="text-[9px] font-bold uppercase tracking-widest"
                style={{ color: active ? "var(--afb)" : "var(--cs, #8e9cab)" }}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <motion.div
                animate={{
                  background:
                    i < current ? "var(--afb)" : "rgba(57,104,122,0.2)",
                }}
                className="h-[1.5px] w-10 mb-4 mx-1 rounded-full"
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
