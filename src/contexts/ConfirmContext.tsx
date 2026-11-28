"use client"

/**
 * ConfirmContext - Global Confirmation Dialog System
 *
 * Provides a centralized confirmation dialog that can be triggered from
 * anywhere in the application using an async/await pattern.
 *
 * Features:
 * - Promise-based API - returns true/false based on user action
 * - Customizable title, message, and button text
 * - Destructive action styling option
 * - Single dialog at a time
 *
 * @module contexts/ConfirmContext
 */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react"

import type { ConfirmOptions, ConfirmState } from "@/types"
import { defaultConfirmState, defaultConfirmOptions } from "@/types"

interface ConfirmActionsContextType {
  /** Opens confirm dialog and returns Promise<boolean> */
  confirm: (options: ConfirmOptions | string) => Promise<boolean>
  /** Handles user confirmation */
  handleConfirm: () => void
  /** Handles user cancellation */
  handleCancel: () => void
}

interface ConfirmContextType extends ConfirmActionsContextType {
  /** Current confirm dialog state */
  confirmState: ConfirmState
}

const defaultActions: ConfirmActionsContextType = {
  confirm: async () => false,
  handleConfirm: () => {},
  handleCancel: () => {},
}

const ConfirmStateContext = createContext<ConfirmState>(defaultConfirmState)
const ConfirmActionsContext =
  createContext<ConfirmActionsContextType>(defaultActions)

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [confirmState, setConfirmState] =
    useState<ConfirmState>(defaultConfirmState)
  // Store resolve function in a ref to avoid dependency in callbacks
  const resolveRef = useRef<((value: boolean) => void) | null>(null)

  const confirm = useCallback(
    (options: ConfirmOptions | string): Promise<boolean> => {
      return new Promise(resolve => {
        const normalizedOptions: ConfirmOptions =
          typeof options === "string"
            ? { ...defaultConfirmOptions, message: options }
            : { ...defaultConfirmOptions, ...options }

        resolveRef.current = resolve
        setConfirmState({
          open: true,
          options: normalizedOptions,
          resolve,
        })
      })
    },
    []
  )

  const handleConfirm = useCallback(() => {
    resolveRef.current?.(true)
    resolveRef.current = null
    setConfirmState(defaultConfirmState)
  }, [])

  const handleCancel = useCallback(() => {
    resolveRef.current?.(false)
    resolveRef.current = null
    setConfirmState(defaultConfirmState)
  }, [])

  const actions = useMemo<ConfirmActionsContextType>(
    () => ({
      confirm,
      handleConfirm,
      handleCancel,
    }),
    [confirm, handleConfirm, handleCancel]
  )

  return (
    <ConfirmActionsContext.Provider value={actions}>
      <ConfirmStateContext.Provider value={confirmState}>
        {children}
      </ConfirmStateContext.Provider>
    </ConfirmActionsContext.Provider>
  )
}

/**
 * Hook to access confirmation dialog state + handlers (only for GlobalConfirmDialog).
 */
export function useConfirmState(): ConfirmContextType {
  const confirmState = useContext(ConfirmStateContext)
  const actions = useContext(ConfirmActionsContext)
  return { confirmState, ...actions }
}

/**
 * Hook to access confirmation dialog actions without subscribing to dialog open/close state.
 */
export function useConfirm(): ConfirmActionsContextType {
  return useContext(ConfirmActionsContext)
}
