import { CircularProgress, Typography } from "@mui/material"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { getServerClient, getCurrentUser } from "@/lib/server"
import type { Schtick } from "@/types"
import { NotFound, Show } from "@/components/schticks"
import { Suspense } from "react"
import Breadcrumbs from "@/components/Breadcrumbs"
import { extractId, buildSluggedId, sluggedPath } from "@/lib/slug"

type SchtickPageProperties = {
  params: Promise<{ slugOrId: string }>
}

export default async function SchtickPage({ params }: SchtickPageProperties) {
  const { slugOrId } = await params
  const id = extractId(slugOrId)
  const client = await getServerClient()
  const user = await getCurrentUser()
  if (!client || !user) return <Typography>Not logged in</Typography>

  let schtick: Schtick
  try {
    const response = await client.getSchtick({ id })
    schtick = response.data
  } catch (error) {
    console.error(error)
    return <NotFound />
  }

  // Redirect outside try-catch to avoid catching Next.js redirect errors
  const canonicalId = buildSluggedId(schtick.name, schtick.id)
  if (canonicalId !== slugOrId) {
    redirect(sluggedPath("schticks", schtick.name, schtick.id))
  }

  // Detect mobile device on the server
  const headersState = await headers()
  const userAgent = headersState.get("user-agent") || ""
  const initialIsMobile = /mobile/i.test(userAgent)

  return (
    <>
      <Breadcrumbs client={client} />
      <Suspense fallback={<CircularProgress />}>
        <Show schtick={schtick} initialIsMobile={initialIsMobile} />
      </Suspense>
    </>
  )
}
