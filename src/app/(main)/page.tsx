import { CircularProgress } from "@mui/material"
import { headers, cookies } from "next/headers"
import { Suspense } from "react"
import { redirect } from "next/navigation"
import { getServerClient, requireCampaign } from "@/lib/server"
import type { Campaign } from "@/types"
import { Dashboard } from "@/components/dashboard"
import { MarketingLanding } from "@/components/marketing"

export const metadata = {
  title: "Chi War — Feng Shui 2 Cinematic Action Across Time",
  description:
    "Kick down the doors of history. Run fast-cut Feng Shui 2 action movie campaigns across 690 AD sorcery, 1850s kung fu, neon Hong Kong gunfights, and 2056 wasteland road wars.",
}

export default async function HomePage() {
  const cookieStore = await cookies()
  const token = cookieStore.get("jwtToken")?.value

  // If no token, show marketing landing page
  if (!token) {
    return <MarketingLanding />
  }

  // Authenticated user flow
  await requireCampaign()

  const client = await getServerClient()
  if (!client) {
    redirect("/login")
  }
  const campaignResponse = await client.getCurrentCampaign()
  const campaign = campaignResponse.data as Campaign

  // Detect mobile device on the server
  const headersState = await headers()
  const userAgent = headersState.get("user-agent") || ""
  const initialIsMobile = /mobile/i.test(userAgent)

  return (
    <>
      <Suspense fallback={<CircularProgress />}>
        <Dashboard campaign={campaign} initialIsMobile={initialIsMobile} />
      </Suspense>
    </>
  )
}
