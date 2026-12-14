"use client"
import { useTheme } from "@mui/material"
import { useState, useRef, useEffect } from "react"
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Tooltip,
  ButtonGroup,
  Button,
  Divider,
  FormControlLabel,
  Checkbox,
  Paper,
} from "@mui/material"
import { motion, AnimatePresence } from "framer-motion"
import { Icon } from "@/components/ui"
import {
  AddCharacter,
  AddVehicle,
  InitiativeDialog,
  EndFightDialog,
  ResetFightDialog,
  FightEventsDialog,
  InvitePlayersModal,
  FightEffectsDisplay,
} from "@/components/encounters"
import {
  FaPlay,
  FaPlus,
  FaMinus,
  FaStop,
  FaLink,
  FaArrowRotateLeft,
} from "react-icons/fa6"
import {
  FaMapMarkerAlt,
  FaCaretRight,
  FaCaretDown,
  FaHistory,
} from "react-icons/fa"
import { MdAdminPanelSettings } from "react-icons/md"
import { useEncounter, useClient, useToast } from "@/contexts"
import FightService from "@/services/FightService"
import type { Character, Vehicle } from "@/types"

interface MenuBarProps {
  showHidden: boolean
  onShowHiddenChange: (show: boolean) => void
  onViewLocations?: () => void
  locationsViewActive?: boolean
  locationsPoppedOut?: boolean
}

export default function MenuBar({
  showHidden,
  onShowHiddenChange,
  onViewLocations,
  locationsViewActive,
  locationsPoppedOut,
}: MenuBarProps) {
  const theme = useTheme()
  const { encounter, updateEncounter } = useEncounter()
  const { client } = useClient()
  const { toastSuccess, toastError } = useToast()
  const [open, setOpen] = useState<"character" | "vehicle" | "admin" | null>(
    null
  )
  const [initiativeDialogOpen, setInitiativeDialogOpen] = useState(false)
  const [endFightDialogOpen, setEndFightDialogOpen] = useState(false)
  const [resetFightDialogOpen, setResetFightDialogOpen] = useState(false)
  const [fightEventsDialogOpen, setFightEventsDialogOpen] = useState(false)
  const [invitePlayersModalOpen, setInvitePlayersModalOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  const toggleBox = (type: "character" | "vehicle" | "admin") => {
    setOpen(current => (current === type ? null : type))
  }

  useEffect(() => {
    if (open && panelRef.current) {
      const timer = setTimeout(() => {
        if (!panelRef.current) return
        const panelTop =
          panelRef.current.getBoundingClientRect().top + window.scrollY
        window.scrollTo({
          top: panelTop - 64, // Offset for AppBar height (64px)
          behavior: "smooth",
        })
      }, 300) // Match animation duration (0.3s)
      return () => clearTimeout(timer)
    }
  }, [open])

  const handleStartSequence = () => {
    setInitiativeDialogOpen(true)
  }

  const handleSequenceChange = async (delta: number) => {
    const newSequence = Math.max(0, (encounter.sequence || 0) + delta)
    const updatedEncounter = {
      ...encounter,
      sequence: newSequence,
    }
    await updateEncounter(updatedEncounter)
  }

  const handleApplyInitiatives = async (
    updatedCharacters: (Character | Vehicle)[]
  ) => {
    try {
      // Build shots array for batch update
      const shots = updatedCharacters
        .map(char => {
          // Use shot_id directly so duplicate character entries stay distinct.
          if (!char.shot_id) return null
          return {
            id: char.shot_id,
            shot: Number(char.current_shot ?? 0),
          }
        })
        .filter((s): s is { id: string; shot: number } => Boolean(s))

      // Batch update all shots with new initiative values
      if (shots.length > 0) {
        await client.updateInitiatives(encounter.id, shots)
      }

      // Increment the sequence
      await updateEncounter({
        ...encounter,
        sequence: encounter.sequence + 1,
      })

      toastSuccess("Initiative set and sequence started!")
      setInitiativeDialogOpen(false)
    } catch (error) {
      console.error("Error applying initiatives:", error)
      toastError("Failed to apply initiatives")
    }
  }

  const handleEndFight = async (notes?: string) => {
    try {
      const response = await client.endFight(encounter.id, notes)

      if (response.status === 200) {
        toastSuccess("Fight ended successfully")
        setEndFightDialogOpen(false)
        // Fetch the updated encounter state (endFight returns Fight, not Encounter)
        const updatedEncounterResponse = await client.getEncounter(encounter.id)
        await updateEncounter(updatedEncounterResponse.data)
      }
    } catch (error) {
      console.error("Error ending fight:", error)
      toastError("Failed to end fight")
    }
  }

  const handleResetFight = async (deleteEvents: boolean) => {
    try {
      const response = await client.resetFight(encounter.id, deleteEvents)

      if (response.status === 200) {
        toastSuccess("Fight reset successfully")
        setResetFightDialogOpen(false)
        // Fetch the updated encounter state (resetFight returns Fight, not Encounter)
        const updatedEncounterResponse = await client.getEncounter(encounter.id)
        await updateEncounter(updatedEncounterResponse.data)
      }
    } catch (error) {
      console.error("Error resetting fight:", error)
      toastError("Failed to reset fight")
    }
  }

  // Get all characters and vehicles from the encounter
  const getAllCombatants = () => {
    const characters = FightService.charactersInFight(encounter)
    const vehicles = FightService.vehiclesInFight(encounter)
    return [...characters, ...vehicles]
  }

  // Check if we should show the Start Sequence button
  // Temporarily always show for testing
  const showStartSequence = true // FightService.startOfSequence(encounter)

  return (
    <>
      <AppBar position="sticky" sx={{ top: 0, zIndex: 1100 }}>
        <Toolbar>
          {/* Admin Panel Toggle and Sequence Display */}
          <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
            <Tooltip
              title={
                open === "admin" ? "Close Admin Panel" : "Open Admin Panel"
              }
            >
              <IconButton
                onClick={() => toggleBox("admin")}
                sx={{
                  color: "white",
                  p: 0.5,
                  mr: 1,
                  backgroundColor:
                    open === "admin"
                      ? "rgba(255, 255, 255, 0.2)"
                      : "transparent",
                  borderRadius: 1,
                  "&:hover": {
                    backgroundColor:
                      open === "admin"
                        ? "rgba(255, 255, 255, 0.3)"
                        : "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                {open === "admin" ? (
                  <FaCaretDown size={20} />
                ) : (
                  <FaCaretRight size={20} />
                )}
              </IconButton>
            </Tooltip>
            <Typography
              variant="h6"
              sx={{
                minWidth: 80,
                fontWeight: "bold",
              }}
            >
              Sequence {encounter.sequence ?? 0}
            </Typography>
          </Box>

          {/* Fight Effects */}
          <FightEffectsDisplay
            encounter={encounter}
            effects={encounter.effects}
          />

          <Box sx={{ flexGrow: 1 }} />

          {/* Action Buttons */}
          <IconButton
            onClick={() => toggleBox("vehicle")}
            sx={{
              px: { xs: 0.5, sm: 1 },
              backgroundColor:
                open === "vehicle" ? "rgba(255, 255, 255, 0.2)" : "transparent",
              borderRadius: 1,
              "&:hover": {
                backgroundColor:
                  open === "vehicle"
                    ? "rgba(255, 255, 255, 0.3)"
                    : "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            <Icon keyword="Add Vehicle" color="white" />
          </IconButton>
          <IconButton
            onClick={() => toggleBox("character")}
            sx={{
              px: { xs: 0.5, sm: 1 },
              backgroundColor:
                open === "character"
                  ? "rgba(255, 255, 255, 0.2)"
                  : "transparent",
              borderRadius: 1,
              "&:hover": {
                backgroundColor:
                  open === "character"
                    ? "rgba(255, 255, 255, 0.3)"
                    : "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            <Icon keyword="Add Character" color="white" />
          </IconButton>
          <Divider
            orientation="vertical"
            sx={{
              mx: { xs: 0.5, sm: 1 },
              height: 24,
              backgroundColor: "rgba(255, 255, 255, 0.3)",
            }}
          />
          <IconButton
            onClick={() => onViewLocations?.()}
            sx={{
              color: locationsPoppedOut ? "warning.main" : "white",
              px: { xs: 0.5, sm: 1 },
              backgroundColor:
                locationsViewActive || locationsPoppedOut
                  ? "rgba(255, 255, 255, 0.2)"
                  : "transparent",
              borderRadius: 1,
              "&:hover": {
                backgroundColor:
                  locationsViewActive || locationsPoppedOut
                    ? "rgba(255, 255, 255, 0.3)"
                    : "rgba(255, 255, 255, 0.1)",
              },
            }}
            title={
              locationsPoppedOut ? "Locations (popped out)" : "View Locations"
            }
          >
            <FaMapMarkerAlt size={18} />
          </IconButton>
          <IconButton
            onClick={() => setFightEventsDialogOpen(true)}
            sx={{
              color: "white",
              px: { xs: 0.5, sm: 1 },
              backgroundColor: fightEventsDialogOpen
                ? "rgba(255, 255, 255, 0.2)"
                : "transparent",
              borderRadius: 1,
              "&:hover": {
                backgroundColor: fightEventsDialogOpen
                  ? "rgba(255, 255, 255, 0.3)"
                  : "rgba(255, 255, 255, 0.1)",
              },
            }}
            title="Fight Events"
            aria-label="Fight Events"
          >
            <FaHistory size={18} />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Collapsible Panels */}
      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            ref={panelRef}
            key={open}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              backgroundColor: theme.palette.divider,
              zIndex: 1099,
            }}
          >
            <Box sx={{ p: 2, border: "1px solid", borderColor: "grey.300" }}>
              {open === "admin" && (
                <Box sx={{ maxWidth: 1200, mx: "auto" }}>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 3,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <MdAdminPanelSettings size={24} />
                    Fight Admin
                  </Typography>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(4, 1fr)",
                      },
                      gap: 2,
                    }}
                  >
                    {/* Sequence Controls */}
                    <Paper
                      elevation={1}
                      sx={{ p: 2, height: "100%", minHeight: 100 }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        Sequence
                      </Typography>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Typography sx={{ fontSize: "0.875rem", flex: 1 }}>
                          Current: {encounter.sequence ?? 0}
                        </Typography>
                        <ButtonGroup size="small" variant="contained">
                          <Button
                            onClick={() => handleSequenceChange(-1)}
                            sx={{ minWidth: 28, p: 0.25 }}
                          >
                            <FaMinus size={12} />
                          </Button>
                          <Button
                            onClick={() => handleSequenceChange(1)}
                            sx={{ minWidth: 28, p: 0.25 }}
                          >
                            <FaPlus size={12} />
                          </Button>
                        </ButtonGroup>
                      </Box>
                    </Paper>

                    {/* Initiative Button */}
                    <Paper
                      elevation={1}
                      sx={{ p: 2, height: "100%", minHeight: 100 }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        Initiative
                      </Typography>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<FaPlay />}
                        onClick={handleStartSequence}
                        fullWidth
                        disabled={!showStartSequence}
                        sx={{
                          backgroundColor: initiativeDialogOpen
                            ? "primary.dark"
                            : "primary.main",
                        }}
                      >
                        Roll Initiative
                      </Button>
                    </Paper>

                    {/* View Options */}
                    <Paper
                      elevation={1}
                      sx={{ p: 2, height: "100%", minHeight: 100 }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        View Options
                      </Typography>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={showHidden}
                            onChange={e => onShowHiddenChange(e.target.checked)}
                            size="small"
                          />
                        }
                        label="Show Hidden"
                        sx={{
                          "& .MuiFormControlLabel-label": {
                            fontSize: "0.875rem",
                          },
                        }}
                      />
                    </Paper>

                    {/* Reset Fight */}
                    <Paper
                      elevation={1}
                      sx={{ p: 2, height: "100%", minHeight: 100 }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        Reset Fight
                      </Typography>
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        startIcon={<FaArrowRotateLeft />}
                        onClick={() => setResetFightDialogOpen(true)}
                        fullWidth
                      >
                        Reset Fight
                      </Button>
                    </Paper>

                    {/* End Fight */}
                    <Paper
                      elevation={1}
                      sx={{ p: 2, height: "100%", minHeight: 100 }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        End Fight
                      </Typography>
                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        startIcon={<FaStop />}
                        onClick={() => setEndFightDialogOpen(true)}
                        fullWidth
                        disabled={encounter.ended_at !== null}
                        sx={{
                          opacity: encounter.ended_at !== null ? 0.5 : 1,
                        }}
                      >
                        {encounter.ended_at !== null ? "Ended" : "End Fight"}
                      </Button>
                    </Paper>

                    {/* Invite Players */}
                    <Paper
                      elevation={1}
                      sx={{ p: 2, height: "100%", minHeight: 100 }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        Invite Players
                      </Typography>
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        startIcon={<FaLink />}
                        onClick={() => setInvitePlayersModalOpen(true)}
                        fullWidth
                      >
                        Generate Links
                      </Button>
                    </Paper>
                  </Box>
                </Box>
              )}
              {open === "character" && (
                <AddCharacter
                  open={open === "character"}
                  onClose={() => setOpen(null)}
                />
              )}
              {open === "vehicle" && (
                <AddVehicle
                  open={open === "vehicle"}
                  onClose={() => setOpen(null)}
                />
              )}
            </Box>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dialogs */}
      <InitiativeDialog
        open={initiativeDialogOpen}
        onClose={() => setInitiativeDialogOpen(false)}
        characters={getAllCombatants()}
        onApply={handleApplyInitiatives}
        encounter={encounter}
      />
      <EndFightDialog
        open={endFightDialogOpen}
        onClose={() => setEndFightDialogOpen(false)}
        onConfirm={handleEndFight}
        fightName={encounter.name || ""}
      />
      <ResetFightDialog
        open={resetFightDialogOpen}
        onClose={() => setResetFightDialogOpen(false)}
        onConfirm={handleResetFight}
        fightName={encounter.name || ""}
      />
      <FightEventsDialog
        open={fightEventsDialogOpen}
        onClose={() => setFightEventsDialogOpen(false)}
      />
      <InvitePlayersModal
        open={invitePlayersModalOpen}
        onClose={() => setInvitePlayersModalOpen(false)}
      />
    </>
  )
}
