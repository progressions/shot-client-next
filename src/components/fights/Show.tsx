"use client"

import { useEffect, useState, useCallback } from "react"
import { FormControl, FormHelperText, Stack, Box } from "@mui/material"
import type { Fight, Party, Faction } from "@/types"
import {
  JoinFightButton,
  StartFightButton,
  NumberField,
  Alert,
  NameEditor,
  HeroImage,
  SpeedDialMenu,
  SectionHeader,
  EditableRichText,
  InfoLink,
  Icon,
  Manager,
} from "@/components/ui"
import { EntityActiveToggle, EntityAtAGlanceToggle } from "@/components/common"
import { useCampaign, useClient } from "@/contexts"
import { FightChips, AddParty, EditFightOwner } from "@/components/fights"
import { SoloModeSettings } from "@/components/solo"
import { useEntity } from "@/hooks"
import { FormActions, useForm } from "@/reducers"

type FormStateData = {
  entity: Fight & {
    image?: File | null
  }
}

interface ShowProperties {
  initialIsMobile?: boolean
  fight: Fight
}

export default function Show({ fight: initialFight }: ShowProperties) {
  const { subscribeToEntity, campaign } = useCampaign()
  const { client, user } = useClient()
  const { formState, dispatchForm } = useForm<FormStateData>({
    entity: initialFight,
  })

  // Party state for AddParty component
  const [partyFormState, setPartyFormState] = useState({
    data: {
      filters: {},
      parties: [] as Party[],
      factions: [] as Faction[],
    },
  })
  const { errors, status, data } = formState
  const fight = data.entity
  const { updateEntity, deleteEntity, handleChangeAndSave } = useEntity(
    fight,
    dispatchForm
  )

  useEffect(() => {
    document.title = fight.name ? `${fight.name} - Chi War` : "Chi War"
  }, [fight.name])

  // Subscribe to fight updates
  useEffect(() => {
    const unsubscribe = subscribeToEntity("fight", data => {
      if (data && data.id === initialFight.id) {
        dispatchForm({
          type: FormActions.UPDATE,
          name: "entity",
          value: { ...data },
        })
      }
    })
    return unsubscribe
  }, [subscribeToEntity, initialFight.id, dispatchForm])

  const setFight = (updatedFight: Fight) => {
    dispatchForm({
      type: FormActions.UPDATE,
      name: "entity",
      value: updatedFight,
    })
  }

  const handleStartFight = () => {
    const updatedFight = {
      ...fight,
      started_at: new Date().toISOString(),
    }
    dispatchForm({
      type: FormActions.UPDATE,
      name: "entity",
      value: updatedFight,
    })
    updateEntity(updatedFight)
  }

  const handleJoinFight = () => {
    // TODO: Implement join fight functionality
  }

  const handleChangeLocal = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    dispatchForm({
      type: FormActions.UPDATE,
      name: "entity",
      value: { ...fight, [name]: value },
    })
  }

  // Fetch parties for AddParty component
  const fetchParties = useCallback(
    async (filters: Record<string, unknown> = {}) => {
      try {
        // Build API parameters from filters
        const params: Record<string, unknown> = { autocomplete: true }

        // Add faction_id filter if a faction is selected
        // GenericFilter sets faction_id directly when a faction is selected
        if (filters.faction_id) {
          params.faction_id = filters.faction_id
        }

        const response = await client.getParties(params)
        setPartyFormState(prev => ({
          ...prev,
          data: {
            filters,
            parties: response.data.parties || [],
            factions: response.data.factions || [],
          },
        }))
      } catch (error) {
        console.error("Failed to fetch parties:", error)
      }
    },
    [client]
  )

  // Handle party filter updates - re-fetch parties with new filters
  const handlePartyFiltersUpdate = useCallback(
    (filters: Record<string, unknown>) => {
      fetchParties(filters)
    },
    [fetchParties]
  )

  // Handle adding party to fight
  const handlePartyAdd = useCallback(
    async (party: Party) => {
      try {
        console.log("Adding party to fight:", party.name)
        console.log("Selected party object:", party)
        console.log("Party character IDs:", party.character_ids)
        console.log("Party vehicle IDs:", party.vehicle_ids)

        // Merge party's character_ids and vehicle_ids with fight's existing ones
        const updatedFight = {
          ...fight,
          character_ids: [
            ...(fight.character_ids || []),
            ...(party.character_ids || []),
          ],
          vehicle_ids: [
            ...(fight.vehicle_ids || []),
            ...(party.vehicle_ids || []),
          ],
        }

        await updateEntity(updatedFight)
      } catch (error) {
        console.error("Failed to add party to fight:", error)
      }
    },
    [fight, updateEntity]
  )

  // Fetch parties on component mount
  useEffect(() => {
    fetchParties({})
  }, [fetchParties])

  return (
    <Box
      sx={{
        mb: { xs: 1, md: 2 },
        position: "relative",
      }}
    >
      <SpeedDialMenu onDelete={deleteEntity} />
      <HeroImage entity={fight} setEntity={setFight} />
      <FightChips fight={fight} />
      <StartFightButton fight={fight} onClick={handleStartFight} />
      <JoinFightButton fight={fight} onClick={handleJoinFight} />
      <Alert status={status} />
      <FormControl fullWidth margin="normal" error={!!errors.name}>
        <NameEditor
          entity={fight}
          setEntity={setFight}
          updateEntity={updateEntity}
        />
        {errors.name && <FormHelperText>{errors.name}</FormHelperText>}
      </FormControl>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ my: 1 }}>
        <EditFightOwner fight={fight} updateFight={updateEntity} />
      </Stack>
      <Box>
        <SectionHeader
          title="Description"
          icon={<Icon keyword="Description" />}
        >
          A brief description of the nature of the fight. What are the stakes?
          Where is it located?
        </SectionHeader>
        <FormControl fullWidth margin="normal" error={!!errors.description}>
          <EditableRichText
            name="description"
            html={fight.description}
            editable={true}
            onChange={handleChangeAndSave}
            fallback="No description available."
          />
          {errors.description && (
            <FormHelperText>{errors.description}</FormHelperText>
          )}
        </FormControl>
      </Box>
      <Box>
        <SectionHeader
          title="Details"
          icon={<Icon keyword="Details" />}
        ></SectionHeader>
        <Stack direction="row" spacing={2} sx={{ mt: 2, flexWrap: "wrap" }}>
          <FormControl margin="normal" error={!!errors.season}>
            <NumberField
              label="Season"
              name="season"
              value={fight.season || null}
              onChange={handleChangeLocal}
              onBlur={handleChangeAndSave}
              size="small"
              labelBackgroundColor="#0a0a0a"
            />
            {errors.season && <FormHelperText>{errors.season}</FormHelperText>}
          </FormControl>
          <FormControl margin="normal" error={!!errors.session}>
            <NumberField
              label="Session"
              name="session"
              value={fight.session || null}
              onChange={handleChangeLocal}
              onBlur={handleChangeAndSave}
              size="small"
              labelBackgroundColor="#0a0a0a"
            />
            {errors.session && (
              <FormHelperText>{errors.session}</FormHelperText>
            )}
          </FormControl>
        </Stack>
      </Box>
      <Box>
        <SectionHeader title="Parties" icon={<Icon keyword="Parties" />}>
          Quickly add all members of a <InfoLink href="/parties" info="Party" />{" "}
          to this fight at once. All characters and vehicles in the selected{" "}
          party will be added to the encounter.
        </SectionHeader>
        <AddParty
          formState={partyFormState}
          onFiltersUpdate={handlePartyFiltersUpdate}
          onPartyAdd={handlePartyAdd}
        />
      </Box>
      <Stack direction="column" spacing={2}>
        <Manager
          icon={<Icon keyword="Fighters" size="24" />}
          parentEntity={fight}
          childEntityName="Character"
          title="Fighters"
          description={
            <>
              A <InfoLink href="/fights" info="Fight" /> is a battle between{" "}
              <InfoLink href="/characters" info="Characters" />, with the stakes{" "}
              often involving control of a{" "}
              <InfoLink href="/sites" info="Feng Shui Site" />.
            </>
          }
          onListUpdate={updateEntity}
          allowDuplicates={true}
        />
        <Manager
          icon={<Icon keyword="Vehicles" size="24" />}
          parentEntity={fight}
          childEntityName="Vehicle"
          title="Vehicles"
          description={
            <>
              A <InfoLink href="/fights" info="Fight" /> is a battle between{" "}
              <InfoLink href="/characters" info="Characters" />, with the stakes{" "}
              often involving control of a{" "}
              <InfoLink href="/sites" info="Feng Shui Site" />.
            </>
          }
          onListUpdate={updateEntity}
          allowDuplicates={true}
        />
        <Manager
          icon={<Icon keyword="Adventures" size="24" />}
          parentEntity={fight}
          childEntityName="Adventure"
          title="Adventures"
          relationship="adventures"
          description={
            <>
              The <InfoLink href="/adventures" info="Adventures" /> that include
              this <InfoLink href="/fights" info="Fight" /> as part of their
              storyline.
            </>
          }
          onListUpdate={updateEntity}
        />
      </Stack>
      {/* Solo Play Section */}
      <Box>
        <SectionHeader title="Solo Play" icon={<Icon keyword="Solo" />}>
          Enable solo play mode to run this encounter as a single-player
          experience. NPCs will act automatically based on the selected
          behavior.
        </SectionHeader>
        <SoloModeSettings
          fight={fight}
          characters={fight.characters || []}
          onUpdate={async updates => {
            const updatedFight = { ...fight, ...updates }
            await updateEntity(updatedFight)
          }}
        />
      </Box>
      {(user?.admin || (campaign && user?.id === campaign.gamemaster_id)) && (
        <>
          <SectionHeader
            title="Administrative Controls"
            icon={<Icon keyword="Administration" />}
          >
            Manage the visibility and status of this fight.
          </SectionHeader>
          <Stack direction="row" spacing={3} sx={{ my: 1 }}>
            <EntityActiveToggle
              entity={fight}
              handleChangeAndSave={handleChangeAndSave}
            />
            <EntityAtAGlanceToggle
              entity={fight}
              handleChangeAndSave={handleChangeAndSave}
            />
          </Stack>
        </>
      )}
    </Box>
  )
}
