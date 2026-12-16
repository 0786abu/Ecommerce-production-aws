const listeners = new Set()
const timers = new Map()
let toasts = []
let nextId = 0

export const subscribeToToasts = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const getToasts = () => toasts

const emit = () => listeners.forEach((listener) => listener())

const dismiss = (id) => {
  if (id === undefined) {
    timers.forEach((timer) => clearTimeout(timer))
    timers.clear()
    toasts = []
  } else {
    clearTimeout(timers.get(id))
    timers.delete(id)
    toasts = toasts.filter((item) => item.id !== id)
  }
  emit()
}

const show = (message, type = "success", options = {}) => {
  const id = ++nextId
  const text = typeof message === "string" ? message : message?.message
  const duration = Number.isFinite(options.duration) ? Math.max(0, options.duration) : 4000
  const item = { id, type, message: text || (type === "error" ? "Something went wrong. Please try again." : "Done."), duration }

  if (toasts.length >= 4) {
    const oldest = toasts[0]
    clearTimeout(timers.get(oldest.id))
    timers.delete(oldest.id)
  }
  toasts = [...toasts.slice(-3), item]
  emit()

  if (duration > 0) timers.set(id, setTimeout(() => dismiss(id), duration))
  return id
}

export const toast = Object.assign(
  (message, options) => show(message, "success", options),
  {
    success: (message, options) => show(message, "success", options),
    error: (message, options) => show(message, "error", options),
    info: (message, options) => show(message, "info", options),
    dismiss,
  },
)
