"use client"
import type { Party } from "@/types"
import { GridColDef } from "@mui/x-data-grid"
import { Box } from "@mui/material"
import { FormStateType, FormStateAction } from "@/reducers"
import {
  BaseDataGrid,
  FactionLink,
  PartyLink,
  MembersGroup,
} from "@/components/ui"
import { EntityAvatar } from "@/components/avatars"
import { PartiesTableFormState } from "@/types/forms"

interface ViewProps {
  formState: FormStateType<PartiesTableFormState>
  dispatchForm: (action: FormStateAction<PartiesTableFormState>) => void
}

const columns: GridColDef<Party>[] = [
  {
    field: "avatar",
    headerName: "",
    width: 70,
    editable: false,
    sortable: false,
    renderCell: params => (
      <Box sx={{ display: "flex", alignItems: "center", height: "100%" }}>
        <EntityAvatar entity={params.row} />
      </Box>
    ),
  },
  {
    field: "name",
    headerName: "Name",
    width: 350,
    editable: false,
    sortable: true,
    renderCell: params => <PartyLink party={params.row} />,
  },
  {
    field: "faction",
    headerName: "Faction",
    width: 150,
    editable: false,
    sortable: true,
    renderCell: params => {
      if (params.row.faction?.id) {
        return <FactionLink faction={params.row.faction} />
      }
      return null
    },
  },
  {
    field: "members",
    headerName: "Members",
    width: 150,
    editable: false,
    sortable: true,
    renderCell: params => (
      <Box sx={{ display: "flex", alignItems: "center", height: "100%" }}>
        <MembersGroup items={params.row.characters || []} max={3} />
      </Box>
    ),
  },
  {
    field: "created_at",
    headerName: "Created",
    type: "date",
    width: 110,
    editable: false,
  },
]

export default function View({ formState, dispatchForm }: ViewProps) {
  const { parties } = formState.data
  const rows = parties.map(party => ({
    ...party,
    created_at: new Date(party.created_at),
  }))

  return (
    <BaseDataGrid
      formState={formState}
      dispatchForm={dispatchForm}
      columns={columns}
      rows={rows}
    />
  )
}
