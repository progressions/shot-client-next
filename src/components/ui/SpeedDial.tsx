"use client"

import { SpeedDialMenu } from "./SpeedDialMenu"
import { useState } from "react"

export type SpeedDialActionItem = {
  [key: string]: unknown
  icon: React.ReactNode
  name: string
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
  preventClose?: boolean
}

export const actions: SpeedDialActionItem[] = []

type SpeedDialProps = {
  actions?: SpeedDialActionItem[]
}

export function SpeedDial({
  actions: initialActions = actions,
}: SpeedDialProps) {
  const [open, setOpen] = useState(false)

  return (
    <SpeedDialMenu
      actions={initialActions}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
    />
  )
}
