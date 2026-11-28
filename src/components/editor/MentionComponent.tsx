"use client"

import { NodeViewWrapper, NodeViewProps } from "@tiptap/react"
import MentionLink from "./MentionLink"

export default function MentionComponent({ node }: NodeViewProps) {
  const { id, label, className } = node.attrs

  return (
    <NodeViewWrapper as="span">
      <MentionLink id={id} label={label} className={className} />
    </NodeViewWrapper>
  )
}
