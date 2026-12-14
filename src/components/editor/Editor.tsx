"use client"
import { Box } from "@mui/material"
import StarterKit from "@tiptap/starter-kit"
import type { Editor as TipTapEditor } from "@tiptap/core"
import CustomMention from "@/components/editor/CustomMention"
import styles from "@/components/editor/Editor.module.scss"
import { RichTextEditor, type RichTextEditorRef } from "mui-tiptap"
import { useCallback, useMemo, useRef, useEffect } from "react"
import suggestion from "./suggestion.js"
import type { EditorChangeEvent } from "@/types"
import { useClient } from "@/contexts"
import { useTheme } from "@mui/material/styles"
import { styleOverrides } from "@/components/editor/styleOverrides"

type EditorProps = {
  name: string
  value?: string | null
  onChange?: (event: EditorChangeEvent) => void
}

export default function Editor({ name, value, onChange }: EditorProps) {
  const { user, client } = useClient()
  const theme = useTheme()
  const editorReference = useRef<RichTextEditorRef>(null)
  const saveOnBlur = useCallback(
    ({ editor }: { editor: TipTapEditor }) => {
      const html = editor.getHTML()
      const event = {
        target: {
          name,
          value: html,
        },
      }
      onChange?.(event)
    },
    [name, onChange]
  )
  // Sync editor content when value prop changes
  useEffect(() => {
    if (editorReference.current) {
      const editorComponent = editorReference.current
      // Access the actual TipTap editor instance
      const editor = editorComponent.editor
      if (editor) {
        const currentContent = editor.getHTML()
        if (currentContent !== value && value !== undefined) {
          editor.commands.setContent(value || "")
        }
      }
    }
  }, [value])

  const extensions = useMemo(
    () => [
      StarterKit,
      CustomMention.configure({
        HTMLAttributes: { class: styles.mention },
        suggestion: suggestion(user, client),
      }),
    ],
    [user, client]
  )
  return (
    <Box
      sx={{
        border: `1px solid ${theme.palette.divider} !important`,
        borderRadius: `${theme.shape.borderRadius}px`,
        "&:hover": {
          border: `1px solid ${theme.palette.primary.main} !important`,
        },
      }}
    >
      <RichTextEditor
        ref={editorReference}
        extensions={extensions}
        content={value || ""}
        immediatelyRender={false}
        onBlur={saveOnBlur}
        sx={styleOverrides}
      />
    </Box>
  )
}
