"use client"

import { useState, useEffect } from "react"
import {
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  type OpenReason,
  type CloseReason,
} from "@mui/material"
import MoreHorizIcon from "@mui/icons-material/MoreHoriz"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import { SystemStyleObject, Theme } from "@mui/system"
import type { MouseEvent, SyntheticEvent } from "react"

type Action = {
  [key: string]: unknown
  icon: React.ReactNode
  name: string
  onClick?: (event: MouseEvent<HTMLElement>) => void
  preventClose?: boolean
}

type SpeedDialMenuProps = {
  onEdit?: () => void
  onDelete?: () => void
  actions?: Action[]
  sx?: SystemStyleObject<Theme>
  open?: boolean
  onOpen?: () => void
  onClose?: () => void // Made optional
}

export function SpeedDialMenu({
  onEdit,
  onDelete,
  actions: initialActions,
  sx = {},
  open: openProp,
  onOpen,
  onClose,
}: SpeedDialMenuProps) {
  const [persist, setPersist] = useState(false)
  const [localOpen, setLocalOpen] = useState(false)
  const isControlled = typeof openProp === "boolean"
  const open = isControlled ? openProp : localOpen

  // Reset persist when SpeedDial is closed externally
  useEffect(() => {
    if (!open) {
      setPersist(false)
    }
  }, [open])

  const defaultActions: Action[] = [
    { icon: <DeleteIcon />, name: "Delete", onClick: onDelete },
  ]
  if (onEdit) {
    defaultActions.unshift({
      icon: <EditIcon />,
      name: "Edit",
      onClick: onEdit,
      preventClose: true, // Prevent closing when editing
    })
  }

  const actions = initialActions || defaultActions

  const closeMenu = () => {
    setPersist(false)
    if (isControlled) {
      onClose?.()
    } else {
      setLocalOpen(false)
    }
  }

  const handleOpen = (
    _event: SyntheticEvent<unknown, Event>,
    reason: OpenReason
  ) => {
    if (reason !== "toggle") {
      return
    }
    if (isControlled) {
      onOpen?.()
    } else {
      setLocalOpen(true)
    }
  }

  const handleActionClick =
    (action: Action) => (event: MouseEvent<HTMLElement>) => {
      if (action.preventClose) {
        event.stopPropagation()
        setPersist(true)
      } else {
        closeMenu()
      }
      if (action.onClick) {
        action.onClick(event)
      }
    }

  const handleClose = (
    _event: SyntheticEvent<unknown, Event>,
    reason: CloseReason
  ) => {
    if (reason === "escapeKeyDown") {
      closeMenu()
      return
    }

    if (reason !== "toggle") {
      return
    }

    if (persist) {
      setPersist(false)
      return
    }

    closeMenu()
  }

  return (
    <SpeedDial
      ariaLabel="More actions"
      sx={{
        position: "absolute",
        right: 0,
        "& .MuiSpeedDial-fab": {
          width: 36,
          height: 36,
          minHeight: 36,
          boxShadow: "none",
        },
        ...sx,
      }}
      icon={<SpeedDialIcon openIcon={<MoreHorizIcon />} />}
      direction="down"
      open={open}
      onOpen={handleOpen}
      onClose={handleClose}
    >
      {actions.map(action => (
        <SpeedDialAction
          key={action.name}
          icon={action.icon}
          tooltipTitle={action.name}
          onClick={handleActionClick(action)}
        />
      ))}
    </SpeedDial>
  )
}
