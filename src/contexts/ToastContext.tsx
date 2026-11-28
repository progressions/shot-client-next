"use client"

/**
 * ToastContext - Global Notification System
 *
 * Provides a centralized toast notification system for displaying
 * success, error, info, and warning messages throughout the application.
 *
 * Features:
 * - Four severity levels: success, error, info, warning
 * - Auto-close functionality
 * - Single toast at a time (new toasts replace existing)
 *
 * @module contexts/ToastContext
 */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"

import type { Toast } from "@/types"
import { defaultToast } from "@/types"

interface ToastProviderProps {
  children: React.ReactNode
}

/**
 * Context type for toast action functions (stable across renders).
 */
interface ToastActionsContextType {
  /** Closes the currently displayed toast */
  closeToast: () => void
  /** Displays a success toast with a green indicator */
  toastSuccess: (message: string) => void
  /** Displays an error toast with a red indicator. Defaults to "There was an error." */
  toastError: (message?: string) => void
  /** Displays an info toast with a blue indicator */
  toastInfo: (message: string) => void
  /** Displays a warning toast with an orange indicator */
  toastWarning: (message: string) => void
}

/**
 * Full toast context type including current toast state (for toast renderer).
 */
interface ToastContextType extends ToastActionsContextType {
  /** Current toast state including open status, message, and severity */
  toast: Toast
}

const defaultActions: ToastActionsContextType = {
  closeToast: () => {},
  toastSuccess: (_message: string) => {},
  toastError: (_message?: string) => {},
  toastInfo: (_message: string) => {},
  toastWarning: (_message: string) => {},
}

const ToastStateContext = createContext<Toast>(defaultToast)
const ToastActionsContext =
  createContext<ToastActionsContextType>(defaultActions)

export function ToastProvider({ children }: ToastProviderProps) {
  const [toast, setToast] = useState<Toast>(defaultToast)

  const toastSuccess = useCallback((message: string) => {
    setToast({ open: true, message, severity: "success" })
  }, [])

  const toastError = useCallback((message = "There was an error.") => {
    setToast({ open: true, message, severity: "error" })
  }, [])

  const toastInfo = useCallback((message: string) => {
    setToast({ open: true, message, severity: "info" })
  }, [])

  const toastWarning = useCallback((message: string) => {
    setToast({ open: true, message, severity: "warning" })
  }, [])

  const closeToast = useCallback((): void => {
    setToast((prevToast: Toast) => ({ ...prevToast, open: false }))
  }, [])

  const actions = useMemo<ToastActionsContextType>(
    () => ({
      closeToast,
      toastSuccess,
      toastError,
      toastInfo,
      toastWarning,
    }),
    [closeToast, toastSuccess, toastError, toastInfo, toastWarning]
  )

  return (
    <ToastActionsContext.Provider value={actions}>
      <ToastStateContext.Provider value={toast}>
        {children}
      </ToastStateContext.Provider>
    </ToastActionsContext.Provider>
  )
}

/**
 * Hook to access toast state + actions (only for the toast display component).
 */
export function useToastState(): ToastContextType {
  const toast = useContext(ToastStateContext)
  const actions = useContext(ToastActionsContext)
  return { toast, ...actions }
}

/**
 * Hook to access stable toast notification functions without subscribing to toast state changes.
 * Components calling useToast() will NOT re-render when toasts open or close.
 */
export function useToast(): ToastActionsContextType {
  return useContext(ToastActionsContext)
}
