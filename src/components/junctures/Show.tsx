"use client"

import { useCallback, useEffect, useMemo } from "react"
import { Stack, Box } from "@mui/material"
import type { Juncture } from "@/types"
import { useCampaign, useClient } from "@/contexts"
import {
  Alert,
  Manager,
  HeroImage,
  SpeedDialMenu,
  SectionHeader,
  EditableRichText,
  NameEditor,
  InfoLink,
  Icon,
  RichDescription,
  BacklinksModal,
} from "@/components/ui"
import { EntityActiveToggle, EntityAtAGlanceToggle } from "@/components/common"
import { EditEntityNotionLink } from "@/components/common"
import { NotionSyncLogList } from "@/components/characters"
import { useEntity } from "@/hooks"
import { EditFaction } from "@/components/factions"
import { FormActions, useForm } from "@/reducers"
import { createBacklinksFetcher } from "@/lib/backlinks"

interface ShowProperties {
  initialIsMobile?: boolean
  juncture: Juncture
}

type FormStateData = {
  entity: Juncture & {
    image?: File | null
  }
}

export default function Show({ juncture: initialJuncture }: ShowProperties) {
  const { subscribeToEntity, campaign } = useCampaign()
  const { user, client } = useClient()
  const { formState, dispatchForm } = useForm<FormStateData>({
    entity: initialJuncture,
  })
  const { status } = formState
  const juncture = formState.data.entity

  const { updateEntity, deleteEntity, handleChangeAndSave } = useEntity(
    juncture,
    dispatchForm
  )

  // Check permissions for administrative controls
  const hasAdminPermission =
    user?.admin || (campaign && user?.id === campaign.gamemaster_id)

  const setJuncture = useCallback(
    (juncture: Juncture) => {
      dispatchForm({
        type: FormActions.UPDATE,
        name: "entity",
        value: juncture,
      })
    },
    [dispatchForm]
  )

  useEffect(() => {
    document.title = juncture.name ? `${juncture.name} - Chi War` : "Chi War"
  }, [juncture.name])

  // Subscribe to juncture updates
  useEffect(() => {
    const unsubscribe = subscribeToEntity("juncture", data => {
      if (data && data.id === initialJuncture.id) {
        dispatchForm({
          type: FormActions.UPDATE,
          name: "entity",
          value: { ...data },
        })
      }
    })
    return unsubscribe
  }, [subscribeToEntity, initialJuncture.id, dispatchForm])

  const fetchBacklinks = useMemo(() => createBacklinksFetcher(client), [client])

  return (
    <Box
      sx={{
        mb: { xs: 1, md: 2 },
        position: "relative",
      }}
    >
      <SpeedDialMenu onDelete={deleteEntity} />
      <HeroImage entity={juncture} setEntity={setJuncture} />
      <Box sx={{ mb: 1 }}>
        <BacklinksModal
          entityId={juncture.id}
          entityType="juncture"
          fetchBacklinks={fetchBacklinks}
        />
      </Box>
      <Alert status={status} />
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        sx={{ my: 1, flexWrap: "wrap" }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <NameEditor
            entity={juncture}
            setEntity={setJuncture}
            updateEntity={updateEntity}
          />
        </Box>
        <EditEntityNotionLink
          entity={juncture}
          entityType="juncture"
          updateEntity={setJuncture}
        />
      </Stack>
      <Box sx={{ mb: 2 }}>
        <SectionHeader title="Faction" icon={<Icon keyword="Factions" />}>
          A <InfoLink href="/junctures" info="Juncture" /> belongs to a{" "}
          <InfoLink href="/factions" info="Faction" />, which controls its most
          powerful <InfoLink href="/sites" info="Feng Shui Sites" />.
        </SectionHeader>
        <Box sx={{ width: 400, mt: 3, mb: 4 }}>
          <EditFaction entity={juncture} updateEntity={updateEntity} />
        </Box>
      </Box>
      <Box>
        <SectionHeader
          title="Description"
          icon={<Icon keyword="Description" />}
        />
        <EditableRichText
          name="description"
          html={juncture.description}
          editable={true}
          onChange={handleChangeAndSave}
          fallback="No description available."
        />
      </Box>
      {juncture.rich_description && (
        <Box sx={{ mb: 2 }}>
          <SectionHeader
            title="Full Description"
            icon={<Icon keyword="Description" />}
            sx={{ mb: 2 }}
          >
            Extended description with linked mentions to other entities.
          </SectionHeader>
          <RichDescription
            markdown={juncture.rich_description}
            mentions={juncture.mentions}
          />
        </Box>
      )}

      {hasAdminPermission && juncture.rich_description_gm_only && (
        <Box sx={{ mb: 2 }}>
          <SectionHeader
            title="GM Only"
            icon={<Icon keyword="Administration" />}
            sx={{ mb: 2 }}
          >
            This content is only visible to gamemasters.
          </SectionHeader>
          <RichDescription
            markdown={juncture.rich_description_gm_only}
            mentions={juncture.mentions}
          />
        </Box>
      )}

      <Stack direction="column" spacing={2}>
        <Manager
          icon={<Icon keyword="Fighters" />}
          name="juncture"
          title="Juncture Natives"
          parentEntity={juncture}
          childEntityName="Character"
          description={
            <>
              <InfoLink href="/characters" info="Characters" /> born into a
              specific <InfoLink href="/junctures" info="Juncture" /> often
              travel through the <InfoLink info="Netherworld" />, participating
              in the <InfoLink info="Chi War" />, enaging in its conflicts and
              shaping its outcomes.
            </>
          }
          onListUpdate={updateEntity}
        />
      </Stack>
      {hasAdminPermission && (
        <>
          <SectionHeader
            title="Administrative Controls"
            icon={<Icon keyword="Administration" />}
          >
            Manage the visibility and status of this juncture.
          </SectionHeader>
          <Stack direction="row" spacing={3} sx={{ my: 1, flexWrap: "wrap" }}>
            <EntityActiveToggle
              entity={juncture}
              handleChangeAndSave={handleChangeAndSave}
            />
            <EntityAtAGlanceToggle
              entity={juncture}
              handleChangeAndSave={handleChangeAndSave}
            />
          </Stack>
          <NotionSyncLogList
            entity={juncture}
            entityType="juncture"
            onSync={setJuncture}
          />
        </>
      )}
    </Box>
  )
}
