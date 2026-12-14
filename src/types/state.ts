import { User } from "./resources"
import type { Severity } from "./ui"

/**
 * Form state management types
 * These types define the structure and actions for form state reducers
 */

export enum FormActions {
  EDIT = "edit",
  OPEN = "open",
  SUBMIT = "submit",
  DISABLE = "disable",
  LOADING = "loading",
  ERROR = "error",
  ERRORS = "errors",
  STATUS = "status",
  SUCCESS = "success",
  UPDATE = "update",
  RESET = "reset",
}

export interface EditAction {
  type: FormActions.EDIT
  name?: string | number | symbol
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value?: any
}

export interface SubmitAction {
  type: FormActions.SUBMIT
}

export interface UpdateAction {
  type: FormActions.UPDATE
  name?: string | number | symbol
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload?: Record<string, any>
}

export interface OpenAction {
  type: FormActions.OPEN
  payload?: boolean
  value?: boolean
}

export interface DisableAction {
  type: FormActions.DISABLE
  payload?: boolean
  value?: boolean
}

export interface LoadingAction {
  type: FormActions.LOADING
  payload?: boolean
  value?: boolean
}

export interface ErrorAction {
  type: FormActions.ERROR
  name?: string
  value?: string | null
  payload?: string | null
}

export interface ErrorsAction {
  type: FormActions.ERRORS
  payload?: { [key: string]: string | null | undefined } | null
  value?: { [key: string]: string | null | undefined } | null
}

export interface StatusAction {
  type: FormActions.STATUS
  severity?: Severity
  message?: string | null
  value?: { severity: Severity; message: string } | null
}

export interface SuccessAction {
  type: FormActions.SUCCESS
  payload?: string | null
  value?: string | null
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface ResetAction<_T = any> {
  type: FormActions.RESET
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload?: FormStateType<any>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value?: any
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface FormStateType<T = any> {
  edited: boolean
  loading: boolean
  saving: boolean
  disabled: boolean
  open: boolean
  error?: string | null
  errors: { [key: string]: string | null | undefined }
  status: { severity: Severity; message: string } | null
  success: string | null
  data: T
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FormStateAction<T = any> =
  | EditAction
  | SubmitAction
  | UpdateAction
  | OpenAction
  | DisableAction
  | LoadingAction
  | ErrorAction
  | ErrorsAction
  | StatusAction
  | SuccessAction
  | ResetAction<T>

/**
 * User state management types
 */

export enum UserActions {
  EDITED = "edited",
  UPDATE = "update",
  SUBMIT = "submit",
  USER = "user",
  RESET = "reset",
}

export interface UserActionNoPayload {
  type: Extract<
    UserActions,
    UserActions.EDITED | UserActions.SUBMIT | UserActions.RESET
  >
}

export interface UserUpdateAction {
  type: Extract<UserActions, UserActions.UPDATE>
  name: string
  value: string | boolean | number
}

export interface UserPayloadAction {
  type: Extract<UserActions, UserActions.USER>
  payload: User
}

export interface UserStateType {
  edited: boolean
  saving: boolean
  user: User
}

export type UserStateAction =
  | UserActionNoPayload
  | UserUpdateAction
  | UserPayloadAction

/**
 * Context state types for global app state
 */

export interface AppState {
  user: User | null
  currentCampaign: import("./resources").Campaign | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface ToastState {
  open: boolean
  message: string
  severity: "success" | "error" | "warning" | "info"
}

export interface EncounterState {
  currentFight: import("./resources").Fight | null
  shots: import("./resources").Shot[]
  isActive: boolean
  isLoading: boolean
}

/**
 * Local storage state types
 */

export interface LocalStorageState {
  currentCampaignId: string | null
  userPreferences: {
    theme: "light" | "dark" | "system"
    itemsPerPage: number
    defaultSort: string
  }
  cache: {
    timestamp: number
    data: Record<string, unknown>
  }
}
