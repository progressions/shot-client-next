"use client"

import { useMemo } from "react"
import { Box } from "@mui/material"
import type { SystemStyleObject, Theme } from "@mui/system"
import DOMPurify from "isomorphic-dompurify"
import parse, {
  Element,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser"
import MentionLink from "@/components/editor/MentionLink"

interface RichTextRendererProperties {
  html: string
  sx?: SystemStyleObject<Theme>
}

const SANITIZE_CONFIG = {
  ADD_ATTR: [
    "data-type",
    "data-id",
    "data-label",
    "data-href",
    "data-mention-id",
    "data-mention-class-name",
    "data-mention-suggestion-char",
    "target",
    "rel",
  ],
}

function getTextContent(node: Element): string {
  return (node.children || [])
    .map(child => {
      if ("data" in child && typeof child.data === "string") {
        return child.data
      }
      if (child instanceof Element) {
        return getTextContent(child)
      }
      return ""
    })
    .join("")
}

const parserOptions: HTMLReactParserOptions = {
  replace(domNode: DOMNode) {
    if (!(domNode instanceof Element)) return

    const attribs = domNode.attribs || {}

    // TipTap mention span: <span data-type="mention" data-id="..." data-label="..." data-mention-class-name="...">
    if (
      domNode.name === "span" &&
      attribs["data-type"] === "mention" &&
      attribs["data-id"]
    ) {
      const label =
        attribs["data-label"] || getTextContent(domNode).replace(/^@/, "")
      return (
        <MentionLink
          id={attribs["data-id"]}
          label={label}
          className={attribs["data-mention-class-name"] || ""}
        />
      )
    }

    // Legacy mention anchor: <a href="..." data-mention-id="..." data-mention-class-name="...">@Label</a>
    if (domNode.name === "a" && attribs["data-mention-id"]) {
      const label = getTextContent(domNode).replace(/^@/, "")
      return (
        <MentionLink
          id={attribs["data-mention-id"]}
          label={label}
          className={attribs["data-mention-class-name"] || ""}
        />
      )
    }
  },
}

/**
 * Lightweight read-only rich text renderer.
 * Sanitizes HTML and hydrates entity mentions without booting a ProseMirror/TipTap
 * editor instance, allowing instant SSR/first-paint rendering and much smaller bundles.
 */
export default function RichTextRenderer({
  html,
  sx,
}: RichTextRendererProperties) {
  const rendered = useMemo(() => {
    if (!html) return null
    const normalized = html.replaceAll(
      /<li><p>(.*?)<\/p><\/li>/g,
      "<li>$1</li>"
    )
    const sanitized = DOMPurify.sanitize(normalized, SANITIZE_CONFIG)
    return parse(sanitized, parserOptions)
  }, [html])

  if (!rendered) {
    return null
  }

  return (
    <Box className="tiptap ProseMirror" sx={sx}>
      {rendered}
    </Box>
  )
}
