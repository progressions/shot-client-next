"use client"

import { Button, type ButtonProps } from "@mui/material"
import { SystemStyleObject, Theme } from "@mui/system"

type MiniButtonProps = {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>
  className?: string
  size?: "mini" | "small" | "medium" | "large"
  variant?: ButtonProps["variant"]
  color?: ButtonProps["color"]
  disabled?: boolean
  sx?: SystemStyleObject<Theme>
  children?: React.ReactNode
}

export function MiniButton({
  onClick,
  className,
  size,
  variant = "contained",
  color,
  disabled,
  sx: initialSx,
  children,
}: MiniButtonProps) {
  const sx =
    size === "mini"
      ? {
          ...initialSx,
          fontSize: "0.75rem",
          padding: "4px 8px",
          minWidth: "auto",
          lineHeight: "1.2",
        }
      : initialSx
  return (
    <Button
      className={className}
      variant={variant}
      color={color}
      disabled={disabled}
      size="small"
      sx={{
        ...sx,
      }}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
