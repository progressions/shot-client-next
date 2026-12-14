"use client"

import { Editor } from "@/components/editor"
import type { EditorChangeEvent } from "@/types"

type EditableRichTextProps = {
  name: string
  html?: string | null
  editable?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange?: (event: any) => void
  fallback?: string
}

export function EditableRichText({
  name,
  html,
  onChange,
}: EditableRichTextProps) {
  const handleSave = (event: EditorChangeEvent) => {
    if (onChange) {
      onChange(event)
    }
  }

  return <Editor name={name} value={html ?? ""} onChange={handleSave} />
}
