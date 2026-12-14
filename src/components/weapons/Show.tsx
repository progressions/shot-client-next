"use client"

import { VscGithubAction } from "react-icons/vsc"
import { useEffect } from "react"
import { FormControl, FormHelperText, Box, Stack } from "@mui/material"
import type { Weapon } from "@/types"
import { useCampaign, useClient, useConfirm } from "@/contexts"
import {
  WeaponChips,
  Stats,
  EditJunctureCategory,
  WeaponSpeedDial,
} from "@/components/weapons"
import { useToast } from "@/contexts"
import {
  Alert,
  SectionHeader,
  EditableRichText,
  HeroImage,
  NameEditor,
  Icon,
} from "@/components/ui"
import { EntityActiveToggle, EntityAtAGlanceToggle } from "@/components/common"
import { useEntity } from "@/hooks"
import { FormActions, useForm } from "@/reducers"

export const junctureColors: Record<
  string,
  { main: string; rgb: string; contrastText: string }
> = {
  Past: {
    main: "#6D28D9",
    rgb: "rgb(109, 40, 217)",
    contrastText: "#FFFFFF",
  },
  Modern: {
    main: "#047857",
    rgb: "rgb(4, 120, 87)",
    contrastText: "#FFFFFF",
  },
  Ancient: {
    main: "#B45309",
    rgb: "rgb(180, 83, 9)",
    contrastText: "#FFFFFF",
  },
  Future: {
    main: "#1E40AF",
    rgb: "rgb(30, 64, 175)",
    contrastText: "#FFFFFF",
  },
}

interface ShowProperties {
  initialIsMobile?: boolean
  weapon: Weapon
}

type FormStateData = {
  entity: Weapon & {
    image?: File | null
  }
}

export default function Show({ weapon: initialWeapon }: ShowProperties) {
  const { subscribeToEntity, campaign } = useCampaign()
  const { user } = useClient()
  const { confirm } = useConfirm()
  const { toastError } = useToast()
  const { formState, dispatchForm } = useForm<FormStateData>({
    entity: initialWeapon,
  })
  const { status, errors = {} } = formState
  const weapon = formState?.data?.entity || initialWeapon
  const { deleteEntity, updateEntity, handleChangeAndSave } = useEntity<Weapon>(
    weapon,
    dispatchForm
  )

  useEffect(() => {
    document.title = weapon.name ? `${weapon.name} - Chi War` : "Chi War"
  }, [weapon.name])

  // Subscribe to weapon updates
  useEffect(() => {
    const unsubscribe = subscribeToEntity("weapon", data => {
      if (data && data.id === initialWeapon.id) {
        dispatchForm({
          type: FormActions.UPDATE,
          name: "entity",
          value: { ...data },
        })
      }
    })
    return unsubscribe
  }, [subscribeToEntity, initialWeapon.id, dispatchForm])

  const handleDelete = async () => {
    try {
      await deleteEntity()
    } catch (error: unknown) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const axiosErr = error as any
      if (axiosErr?.response?.data?.errors?.carries) {
        const confirmed = await confirm({
          title: "Force Delete Weapon?",
          message:
            "This weapon is carried by one or more characters. Do you want to delete it anyway?",
          confirmText: "Force Delete",
          destructive: true,
        })
        if (confirmed) {
          try {
            await deleteEntity({ force: true })
          } catch (forceError: unknown) {
            console.error(forceError)
            toastError("Failed to delete weapon.")
          }
        }
        return
      }

      console.error("Delete weapon error:", error)
      toastError("Failed to delete weapon.")
    }
  }

  const setWeapon = (updatedWeapon: Weapon) => {
    dispatchForm({
      type: FormActions.UPDATE,
      name: "entity",
      value: updatedWeapon,
    })
  }

  return (
    <Box
      sx={{
        mb: { xs: 1, md: 2 },
        position: "relative",
      }}
    >
      <WeaponSpeedDial weapon={weapon} onDelete={handleDelete} />
      <HeroImage entity={weapon} setEntity={setWeapon} />
      <Alert status={status} />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
          position: "relative",
        }}
      >
        <FormControl fullWidth margin="normal" error={!!errors.name}>
          <NameEditor
            entity={weapon}
            setEntity={setWeapon}
            updateEntity={updateEntity}
          />
          {errors.name && <FormHelperText>{errors.name}</FormHelperText>}
        </FormControl>
      </Box>
      <WeaponChips weapon={weapon} />
      <Stats
        weapon={weapon}
        updateWeapon={updateEntity}
        handleChangeAndSave={handleChangeAndSave}
        state={formState}
      />
      <SectionHeader title="Description" icon={<VscGithubAction size="24" />} />
      <EditableRichText
        name="description"
        html={weapon.description}
        editable={true}
        onChange={handleChangeAndSave}
        fallback="No description available."
      />
      <EditJunctureCategory
        weapon={weapon}
        updateWeapon={updateEntity}
        state={formState}
      />
      {(user?.admin || (campaign && user?.id === campaign.gamemaster_id)) && (
        <>
          <SectionHeader
            title="Administrative Controls"
            icon={<Icon keyword="Administration" />}
          >
            Manage the visibility and status of this weapon.
          </SectionHeader>
          <Stack direction="row" spacing={3} sx={{ my: 1, flexWrap: "wrap" }}>
            <EntityActiveToggle
              entity={weapon}
              handleChangeAndSave={handleChangeAndSave}
            />
            <EntityAtAGlanceToggle
              entity={weapon}
              handleChangeAndSave={handleChangeAndSave}
            />
          </Stack>
        </>
      )}
    </Box>
  )
}
