"use client"

import { useEffect, useState } from "react"
import {
  Card,
  CardContent,
  CardMedia,
  Box,
  Alert,
  Typography,
} from "@mui/material"
import type { Campaign } from "@/types"
import Link from "next/link"
import { CampaignDescription } from "@/components/campaigns"
import { useCampaign, useClient, useToast, useConfirm } from "@/contexts"
import { UserName } from "@/components/names"
import DetailButtons from "@/components/DetailButtons"
import { handleEntityDeletion } from "@/lib/deletionHandler"

interface CampaignDetailProperties {
  campaign: Campaign
  onDelete: (campaignId: string) => void
  onEdit?: (campaign: Campaign) => void
}

export default function CampaignDetail({
  campaign: initialCampaign,
  onDelete,
  onEdit,
}: CampaignDetailProperties) {
  const { user, client } = useClient()
  const { subscribeToEntity } = useCampaign()
  const { toastSuccess, toastError } = useToast()
  const { confirm } = useConfirm()
  const [error, setError] = useState<string | null>(null)
  const [campaign, setCampaign] = useState<Campaign>(initialCampaign)

  const gameMaster =
    user.gamemaster && campaign.gamemaster && user.id === campaign.gamemaster.id

  // Subscribe to campaign updates
  useEffect(() => {
    const unsubscribe = subscribeToEntity("campaign", data => {
      if (data && data.id === initialCampaign.id) {
        setCampaign({ ...data })
      }
    })
    return unsubscribe
  }, [subscribeToEntity, initialCampaign.id])

  const handleDelete = async () => {
    if (!campaign?.id) return

    await handleEntityDeletion(campaign, client.deleteCampaign, {
      entityName: "campaign",
      onSuccess: () => {
        onDelete(campaign.id)
        setError(null)
        toastSuccess("Campaign deleted successfully")
      },
      onError: message => {
        setError(message)
        toastError(message)
      },
      confirm,
    })
  }

  const handleEdit = () => {
    onEdit?.(campaign)
  }

  // Format created_at timestamp for display
  const formattedCreatedAt = campaign.created_at
    ? new Date(campaign.created_at).toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      })
    : "Unknown"

  return (
    <Card sx={{ mb: 2, bgcolor: "#424242" }}>
      {campaign.image_url && (
        <CardMedia
          component="img"
          height="140"
          image={campaign.image_url}
          alt={campaign.name}
          sx={{ objectFit: "cover" }}
        />
      )}
      <CardContent sx={{ p: "1rem" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6" sx={{ color: "#ffffff" }}>
            <Link href={`/campaigns/${campaign.id}`} style={{ color: "#fff" }}>
              {campaign.name}
            </Link>
          </Typography>
          {gameMaster && (
            <DetailButtons
              name="Campaign"
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </Box>
        <CampaignDescription campaign={campaign} />
        <Typography variant="body2" sx={{ mt: 1, color: "#ffffff" }}>
          {campaign.players && campaign.players.length > 0
            ? campaign.players.map((member, index) => (
                <span key={`${member.id}-${index}`}>
                  <UserName user={member} />
                  {index < (campaign.players || []).length - 1 && ", "}
                </span>
              ))
            : null}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: "#ffffff" }}>
          Created: {formattedCreatedAt}
        </Typography>
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
