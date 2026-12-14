"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Box, Typography } from "@mui/material"
import type { Campaign } from "@/types"
import { CampaignName } from "@/components/campaigns"
import { UserName } from "@/components/users"
import { RichTextRenderer } from "@/components/editor"
import { useClient, useCampaign } from "@/contexts"

type CampaignBannerProps = {
  campaign: Campaign
}

// Type guard for campaign update messages from WebSocket
const isCampaignUpdateMessage = (
  data: unknown
): data is { id: Campaign["id"] } => {
  if (!data || typeof data !== "object") return false
  const maybe = data as { id?: unknown }
  return typeof maybe.id === "string"
}

export default function CampaignBanner({
  campaign: initialCampaign,
}: CampaignBannerProps) {
  const { client } = useClient()
  const { subscribeToEntity } = useCampaign()
  const [campaign, setCampaign] = useState<Campaign>(initialCampaign)
  const isFetching = useRef(false)

  const fetchCampaign = useCallback(async () => {
    if (isFetching.current) return
    isFetching.current = true

    try {
      const response = await client.getCampaign(initialCampaign.id)
      if (response.data) {
        setCampaign(
          (response.data as { campaign?: Campaign }).campaign || response.data
        )
      }
    } catch (err) {
      console.error("Error fetching campaign:", err)
    } finally {
      isFetching.current = false
    }
  }, [client, initialCampaign.id])

  // Subscribe to WebSocket updates
  // Note: Including fetchCampaign in deps causes resubscription on client/campaign change,
  // which is acceptable as these changes are infrequent
  useEffect(() => {
    const unsubscribe = subscribeToEntity("campaign", data => {
      if (isCampaignUpdateMessage(data) && data.id === initialCampaign.id) {
        fetchCampaign()
      }
    })
    return unsubscribe
  }, [subscribeToEntity, fetchCampaign, initialCampaign.id])

  return (
    <Box
      sx={{
        p: 2,
        mb: 2,
        borderRadius: 2,
        backgroundColor: "#1d1d1d",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background image container */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "100%",
          backgroundImage: campaign.image_url
            ? `url(${campaign.image_url})`
            : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 1,
        }}
      />
      {/* Overlay to ensure text readability */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 2,
        }}
      />
      {/* Content container with semi-transparent background */}
      <Box
        sx={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          borderRadius: 1,
          p: 2,
          mt: 10,
          mx: "auto",
          maxWidth: "80%",
        }}
      >
        <Typography variant="body2" color="white" textAlign="center">
          Current Campaign
        </Typography>
        <Typography variant="h5" color="white" textAlign="center" gutterBottom>
          <CampaignName campaign={campaign} />
        </Typography>
        <RichTextRenderer html={campaign.description} />
        {campaign.gamemaster && (
          <Typography color="white">
            GM: <UserName user={campaign.gamemaster} />
          </Typography>
        )}
      </Box>
    </Box>
  )
}
