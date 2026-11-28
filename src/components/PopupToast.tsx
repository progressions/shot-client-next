"use client"

import { Snackbar, Alert } from "@mui/material"
import { useToastState } from "@/contexts/ToastContext"

export default function PopupToast() {
  const { toast, closeToast } = useToastState()
  return (
    <Snackbar open={toast.open} onClose={closeToast} autoHideDuration={6000}>
      <Alert severity={toast.severity}>{toast.message}</Alert>
    </Snackbar>
  )
}
