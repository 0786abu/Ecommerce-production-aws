/* eslint-disable react/prop-types */
import { useSyncExternalStore } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { CircleAlert, CircleCheck, Info, X } from "lucide-react"
import { getToasts, subscribeToToasts, toast } from "./toast"

const styles = {
  success: {
    title: "All set",
    icon: CircleCheck,
    iconColor: "text-emerald-700",
    progress: "bg-emerald-600/70",
    dot: "bg-emerald-600",
  },
  error: {
    title: "Something went wrong",
    icon: CircleAlert,
    iconColor: "text-rose-600",
    progress: "bg-rose-500/70",
    dot: "bg-rose-500",
  },
  info: {
    title: "Just so you know",
    icon: Info,
    iconColor: "text-slate-600",
    progress: "bg-slate-500/70",
    dot: "bg-slate-500",
  },
}

const ToastItem = ({ item, reducedMotion }) => {
  const style = styles[item.type] || styles.info
  const Icon = style.icon

  return (
    <motion.li
      layout
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: .94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 34, scale: .96 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      role={item.type === "error" ? "alert" : "status"}
      className="pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-2xl border border-white/90 bg-[#f0f3ee] px-4 py-4 text-[#263b32] shadow-[8px_8px_22px_#bfcac0,-8px_-8px_22px_#ffffff] ring-1 ring-[#dfe7de]/70 backdrop-blur-xl sm:px-5"
    >
      <span className={`absolute bottom-0 left-0 top-0 w-[3px] ${style.dot}`} aria-hidden="true" />
      <span className={`mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf2ec] shadow-[inset_3px_3px_7px_#cbd7cb,inset_-3px_-3px_7px_#ffffff] ${style.iconColor}`} aria-hidden="true">
        <Icon size={20} strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1 pr-1">
        <p className="font-['Manrope'] text-[13px] font-extrabold leading-5 tracking-tight">{style.title}</p>
        <p className="mt-0.5 break-words text-xs leading-[1.55] text-[#62736a]">{item.message}</p>
      </div>
      <button
        type="button"
        onClick={() => toast.dismiss(item.id)}
        aria-label="Dismiss notification"
        className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#849489] transition hover:bg-white/70 hover:text-[#2c4b39] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <X size={16} strokeWidth={1.8} />
      </button>
      {item.duration > 0 && !reducedMotion && (
        <motion.span
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-[2px] origin-left ${style.progress}`}
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: item.duration / 1000, ease: "linear" }}
        />
      )}
    </motion.li>
  )
}

const ToastViewport = () => {
  const items = useSyncExternalStore(subscribeToToasts, getToasts, getToasts)
  const reducedMotion = useReducedMotion()

  return (
    <ol aria-label="Notifications" className="pointer-events-none fixed right-4 top-24 z-[9999] flex w-[min(380px,calc(100vw-2rem))] flex-col gap-3 sm:right-6 sm:top-28">
      <AnimatePresence initial={false}>
        {items.map((item) => <ToastItem key={item.id} item={item} reducedMotion={reducedMotion} />)}
      </AnimatePresence>
    </ol>
  )
}

export default ToastViewport
