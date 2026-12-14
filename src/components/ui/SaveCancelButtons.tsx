import { Stack } from "@mui/material"
import { SaveButton } from "./SaveButton"
import { CancelButton } from "./CancelButton"

interface SaveCancelButtonsProps {
  disabled?: boolean
  cancelDisabled?: boolean
  onSave?: (event: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>
  onCancel?: (
    event: React.MouseEvent<HTMLButtonElement>
  ) => void | Promise<void>
  saveText?: React.ReactNode
  cancelText?: React.ReactNode
}

export function SaveCancelButtons(
  props: React.PropsWithChildren<SaveCancelButtonsProps>
) {
  return (
    <Stack spacing={2} direction="row">
      <CancelButton disabled={props.cancelDisabled} onClick={props.onCancel}>
        {props.cancelText}
      </CancelButton>
      <SaveButton disabled={props.disabled} onClick={props.onSave}>
        {props.saveText}
      </SaveButton>
    </Stack>
  )
}
