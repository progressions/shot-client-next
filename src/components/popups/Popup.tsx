import { Box } from "@mui/material"
import ReactDOMServer from "react-dom/server"
import { RichTextRenderer } from "@/components/editor"
import { contents } from "@/lib/info"
import pluralize from "pluralize"

type PopupProps = {
  keyword: string
}

export default function Popup({ keyword }: PopupProps) {
  const word = pluralize.singular(keyword).toLowerCase()

  const entry = contents[word]
  const html = ReactDOMServer.renderToStaticMarkup(
    entry ? entry.content : <p>Unknown</p>
  )

  return (
    <Box sx={{ maxWidth: 400 }}>
      <RichTextRenderer html={html || ""} />
    </Box>
  )
}
