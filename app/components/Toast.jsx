import { AnimatePresence, motion } from "framer-motion";
import { useToast } from "../hooks/useToast.jsx";

const variantStyles = {
  info: "bg-slate-900 border border-slate-700 text-slate-100",
  success: "bg-emerald-500/15 border border-emerald-400 text-emerald-200",
  warning: "bg-amber-500/15 border border-amber-400 text-amber-100",
  error: "bg-rose-500/15 border border-rose-400 text-rose-100",
};

export default function Toast() {
  const { messages } = useToast();

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-3 px-4 sm:px-6">
      <AnimatePresence mode="popLayout">
        {messages.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className={`w-full max-w-sm rounded-3xl px-5 py-4 shadow-glow ${variantStyles[toast.variant]}`}
          >
            <p className="text-sm leading-6">{toast.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
