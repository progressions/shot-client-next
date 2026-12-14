"use client"

/**
 * useEntity Hook
 *
 * Provides standardized CRUD operations for any entity type in the application.
 * Handles API calls, form state updates, toast notifications, and error handling.
 *
 * Works with the entity_class property to dynamically call the correct API methods.
 * Integrates with the form reducer pattern for state management.
 *
 * @module hooks/useEntity
 */

import { useToast } from "@/contexts/ToastContext"
import { useClient, useApp } from "@/contexts/AppContext"
import { useConfirm } from "@/contexts"
import type { Entity, EditorChangeEvent } from "@/types"
import pluralize from "pluralize"
import { FormActions, type FormStateAction } from "@/reducers"
import { useRouter } from "next/navigation"
import { handleEntityDeletion } from "@/lib/deletionHandler"
import { AxiosError } from "axios"

/**
 * Hook for CRUD operations on any entity type (Character, Campaign, Fight, etc.).
 * Provides standardized create, read, update, delete operations with toast notifications.
 *
 * @param entity - The entity instance to operate on (must have entity_class property)
 * @param dispatchForm - Dispatch function from useForm reducer for state updates
 *
 * @returns Object with entity operations:
 * - `getEntities(params?)` - Fetch list of entities
 * - `createEntity(entity, image)` - Create new entity with optional image
 * - `updateEntity(entity)` - Update existing entity
 * - `deleteEntity()` - Delete the entity and redirect to list
 * - `handleChangeAndSave(event)` - Handle input change and auto-save
 * - `handleFormErrors(error)` - Process API validation errors into form state
 *
 * @example
 * ```tsx
 * const { formState, dispatchForm } = useForm({ entity: character })
 * const { updateEntity, deleteEntity } = useEntity(character, dispatchForm)
 *
 * // Update character
 * await updateEntity({ ...character, name: "New Name" })
 *
 * // Delete character (redirects to /characters)
 * await deleteEntity()
 * ```
 */
export function useEntity<T extends Entity = Entity>(
  entity: T,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatchForm: (action: FormStateAction<any>) => void
) {
  const { client } = useClient()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const dynamicClient = client as unknown as Record<
    string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (...args: any[]) => Promise<{ data: any }>
  >
  const { toastSuccess, toastError } = useToast()
  const { confirm } = useConfirm()
  const { refreshUser } = useApp()
  const entityClass = entity.entity_class || "Entity"
  const name = entityClass.toLowerCase()

  const router = useRouter()

  const pluralName = pluralize(name)
  const getFunction = `get${entityClass}`
  const updateFunction = `update${entityClass}`
  const deleteFunction = `delete${entityClass}`
  const createFunction = `create${entityClass}`

  const getEntities = async (params?: Record<string, unknown>) => {
    dispatchForm({ type: FormActions.EDIT, name: "loading", value: true })
    try {
      const response = await dynamicClient[getFunction](params)
      return response.data
    } catch (error) {
      console.error(`Error fetching ${pluralName}:`, error)
      toastError(`Error fetching ${pluralName}.`)
      throw error
    } finally {
      dispatchForm({ type: FormActions.EDIT, name: "loading", value: false })
    }
  }

  const updateEntity = async (updatedEntity: T) => {
    dispatchForm({ type: FormActions.EDIT, name: "saving", value: true })
    try {
      dispatchForm({
        type: FormActions.UPDATE,
        name: "entity",
        value: { ...updatedEntity },
      })
      const formData = new FormData()
      const entityData = {
        ...updatedEntity,
      }
      formData.append(name, JSON.stringify(entityData))
      const response = await dynamicClient[updateFunction](
        updatedEntity.id,
        formData
      )
      dispatchForm({
        type: FormActions.UPDATE,
        name: "entity",
        value: response.data,
      })
      dispatchForm({ type: FormActions.SUCCESS })
      toastSuccess(`${entityClass} updated successfully`)
    } catch (error) {
      handleFormErrors(error)
      toastError(`Error updating ${name}.`)
      console.error("Error updating entity:", error)
      throw error
    }
  }

  const deleteEntity = async (deleteParams?: { force?: boolean }) => {
    if (!entity?.id) return

    await handleEntityDeletion(
      entity,
      async (ent, params) => {
        await dynamicClient[deleteFunction](ent, params || deleteParams)
      },
      {
        entityName: name,
        onSuccess: () => {
          router.push(`/${pluralName}`)
          toastSuccess(`${entityClass} deleted successfully`)
        },
        onError: message => {
          toastError(message)
        },
        confirm,
      }
    )
  }

  const createEntity = async (newEntity: T, image?: File | null) => {
    const formData = new FormData()
    const merged = { ...entity, ...newEntity } as Record<string, unknown>
    const {
      _tempImageFile: _ignoredTemp,
      image: _entityImage,
      ...cleanedEntity
    } = merged
    const entityData = cleanedEntity

    formData.set(name, JSON.stringify(entityData))
    if (image) {
      formData.append("image", image)
    }

    try {
      const response = await dynamicClient[createFunction](formData)
      toastSuccess(`${entityClass} created successfully`)

      // Refresh user data to update onboarding progress for milestone-tracked entities
      const milestoneEntities = [
        "character",
        "fight",
        "faction",
        "party",
        "site",
      ]
      if (milestoneEntities.includes(name)) {
        console.log(
          `🎯 Entity created: ${name} - calling refreshUser() to update onboarding progress`
        )
        await refreshUser()
      } else {
        console.log(
          `ℹ️ Entity created: ${name} - not a milestone entity, skipping refreshUser()`
        )
      }

      // Return the created entity data
      return response.data
    } catch (error: unknown) {
      const axiosErr = error as AxiosError<{ errors?: unknown }>
      console.error("Error creating entity:", axiosErr?.response?.data?.errors)
      toastError(`Error creating ${name}.`)
      throw error
    }
  }

  const handleChangeAndSave = async (
    event:
      | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | EditorChangeEvent
  ) => {
    const target = event.target as {
      type?: string
      checked?: boolean
      name: string
      value: string
    }
    const value =
      target.type === "checkbox" ? Boolean(target.checked) : target.value
    const updatedEntity = {
      ...entity,
      [target.name]: value,
    } as T
    await updateEntity(updatedEntity)
  }

  const handleFormErrors = (error: unknown) => {
    const axiosError = error as AxiosError<{ errors: Record<string, string[]> }>
    if (axiosError.response?.status === 422) {
      const serverErrors = axiosError.response.data.errors
      const formattedErrors: Record<string, string> = {}
      Object.entries(serverErrors).forEach(([field, messages]) => {
        if (messages && messages.length > 0) {
          formattedErrors[field] = messages[0]
        }
      })
      dispatchForm({
        type: FormActions.ERRORS,
        payload: formattedErrors,
      })
      dispatchForm({
        type: FormActions.STATUS,
        severity: "error",
        message: "Please correct the errors in the form",
      })
    } else {
      dispatchForm({
        type: FormActions.STATUS,
        severity: "error",
        message: "An unexpected error occurred",
      })
    }
    console.error(error)
  }

  return {
    getEntities,
    updateEntity,
    deleteEntity,
    createEntity,
    handleChangeAndSave,
    handleFormErrors,
  }
}
