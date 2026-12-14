"use client"

import dynamic from "next/dynamic"

// Lazy-load the heavy TipTap/ProseMirror Editor so read-only pages importing
// RichTextRenderer from this barrel never bundle mui-tiptap / @tiptap/*
export const Editor = dynamic(() => import("@/components/editor/Editor"), {
  ssr: false,
})
export { default as RichTextRenderer } from "@/components/editor/RichTextRenderer"
