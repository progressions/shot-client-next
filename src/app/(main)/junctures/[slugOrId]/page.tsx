import { CircularProgress, Typography } from "@mui/material"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { getServerClient, getCurrentUser } from "@/lib/server"
import type { Juncture } from "@/types"
import { NotFound, Show } from "@/components/junctures"
import { Suspense } from "react"
import Breadcrumbs from "@/components/Breadcrumbs"
import { extractId, buildSluggedId, sluggedPath } from "@/lib/slug"

type JuncturePageProperties = {
  params: Promise<{ slugOrId: string }>
}

export default async function JuncturePage({ params }: JuncturePageProperties) {
  const { slugOrId } = await params
  const id = extractId(slugOrId)
  const client = await getServerClient()
  const user = await getCurrentUser()
  if (!client || !user) return <Typography>Not logged in</Typography>

  let juncture: Juncture
  try {
    const response = await client.getJuncture({ id })
    juncture = response.data
  } catch (error) {
    console.error(error)
    return <NotFound />
  }

  // Redirect outside try-catch to avoid catching Next.js redirect errors
  const canonicalId = buildSluggedId(juncture.name, juncture.id)
  if (canonicalId !== slugOrId) {
    redirect(sluggedPath("junctures", juncture.name, juncture.id))
  }

  // Detect mobile device on the server
  const headersState = await headers()
  const userAgent = headersState.get("user-agent") || ""
  const initialIsMobile = /mobile/i.test(userAgent)

  return (
    <>
      <Breadcrumbs client={client} />
      <Suspense fallback={<CircularProgress />}>
        <Show juncture={juncture} initialIsMobile={initialIsMobile} />
      </Suspense>
    </>
  )
}
