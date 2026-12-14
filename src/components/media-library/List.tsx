"use client"
import { useState, useCallback, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Box, Pagination, Chip } from "@mui/material"
import { PhotoLibrary as MediaIcon } from "@mui/icons-material"
import {
  useClient,
  useToast,
  useApp,
  useConfirm,
  useCampaignStateContext,
} from "@/contexts"
import { MainHeader } from "@/components/ui"
import { queryParams } from "@/lib"
import type {
  MediaImage,
  MediaLibraryFilters,
  MediaLibraryStats,
  MediaImageEntityType,
} from "@/types"
import Filter from "./Filter"
import ImageGrid from "./ImageGrid"
import BulkActions from "./BulkActions"
import ImageDetailsDialog from "./ImageDetailsDialog"
import AttachImageDialog from "./AttachImageDialog"

interface InitialData {
  images: MediaImage[]
  meta: { total_pages: number; current_page: number; total_count: number }
  stats: MediaLibraryStats
}

interface ListProps {
  initialFilters?: MediaLibraryFilters
  initialData?: InitialData
}

export default function List({ initialFilters, initialData }: ListProps) {
  const router = useRouter()
  const { client } = useClient()
  const { toastSuccess, toastError, toastInfo } = useToast()
  const { confirm } = useConfirm()
  const { user, campaign } = useApp()
  const { subscribeToEntity } = useCampaignStateContext()
  const isGamemaster = user?.gamemaster || user?.admin || false
  const isInitialRender = useRef(true)

  // Initialize from server-fetched data when available
  const [images, setImages] = useState<MediaImage[]>(initialData?.images || [])
  const [loading, setLoading] = useState(!initialData)
  // Initialize filters with ALL fields (like characters page) so queryParams outputs all params
  const [filters, setFilters] = useState<MediaLibraryFilters>({
    status: "all",
    source: "all",
    entity_type: "",
    sort: "inserted_at",
    order: "desc",
    page: 1,
    per_page: 24,
    ...initialFilters,
  })
  const [totalPages, setTotalPages] = useState(
    initialData?.meta?.total_pages || 1
  )
  const [stats, setStats] = useState<MediaLibraryStats>(
    initialData?.stats || {
      total: 0,
      orphan: 0,
      attached: 0,
      uploaded: 0,
      ai_generated: 0,
      total_size_bytes: 0,
    }
  )

  // Selection state
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  // Details dialog
  const [detailsImage, setDetailsImage] = useState<MediaImage | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  // Attach dialog
  const [attachImage, setAttachImage] = useState<MediaImage | null>(null)
  const [attachDialogOpen, setAttachDialogOpen] = useState(false)

  // Tag search state
  const [searchTags, setSearchTags] = useState<string[]>([])
  const isSearchMode = searchTags.length > 0

  const fetchImages = useCallback(
    async (
      overrideFilters?: MediaLibraryFilters & { cache_buster?: string }
    ) => {
      const fetchFilters = overrideFilters || filters
      setLoading(true)
      try {
        const response = await client.getMediaLibrary(fetchFilters)
        setImages(response.data.images)
        setTotalPages(response.data.meta.total_pages)
        // Ensure all stats fields have default values
        const apiStats = response.data.stats || {}
        setStats({
          total: apiStats.total ?? 0,
          orphan: apiStats.orphan ?? 0,
          attached: apiStats.attached ?? 0,
          uploaded: apiStats.uploaded ?? 0,
          ai_generated: apiStats.ai_generated ?? 0,
          total_size_bytes: apiStats.total_size_bytes ?? 0,
        })
      } catch (error) {
        console.error("Failed to fetch media library:", error)
        toastError("Failed to load media library")
      } finally {
        setLoading(false)
      }
    },
    [client, filters, toastError]
  )

  // Search by AI tags
  const searchByTags = useCallback(
    async (tags: string[], page: number = 1) => {
      if (tags.length === 0) return

      setLoading(true)
      try {
        const query = tags.join(",")
        const response = await client.searchByTags(query, {
          page,
          per_page: filters.per_page,
        })
        setImages(response.data.images)
        setTotalPages(response.data.meta.total_pages)
      } catch (error) {
        console.error("Failed to search by tags:", error)
        toastError("Failed to search images")
      } finally {
        setLoading(false)
      }
    },
    [client, filters.per_page, toastError]
  )

  // Only fetch client-side on initial mount if no server data was provided
  // After initial render, URL changes trigger server-side fetch via page.tsx
  useEffect(() => {
    if (!initialData) {
      fetchImages()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sync state when server provides new data (e.g., after URL-triggered fetch)
  useEffect(() => {
    if (initialData) {
      setImages(initialData.images)
      setTotalPages(initialData.meta?.total_pages || 1)
      setStats({
        total: initialData.stats?.total ?? 0,
        orphan: initialData.stats?.orphan ?? 0,
        attached: initialData.stats?.attached ?? 0,
        uploaded: initialData.stats?.uploaded ?? 0,
        ai_generated: initialData.stats?.ai_generated ?? 0,
        total_size_bytes: initialData.stats?.total_size_bytes ?? 0,
      })
      setLoading(false)
    }
  }, [initialData])

  // Subscribe to image updates via WebSocket
  useEffect(() => {
    const unsubscribe = subscribeToEntity("images", data => {
      if (data === "reload") {
        // Use cache_buster for WebSocket-triggered reloads
        fetchImages({ ...filters, cache_buster: "true" })
      }
    })
    return unsubscribe
  }, [subscribeToEntity, fetchImages, filters])

  // Clear selection when filters change
  useEffect(() => {
    setSelectedIds(new Set())
  }, [filters])

  // Handle tag search changes
  useEffect(() => {
    if (searchTags.length > 0) {
      searchByTags(searchTags, 1)
    } else if (!initialData) {
      // When clearing search, fetch normal images
      fetchImages()
    }
  }, [searchTags, searchByTags, fetchImages, initialData])

  const handleSearchTagsChange = (tags: string[]) => {
    setSearchTags(tags)
    // Reset pagination when search changes
    setFilters(prev => ({ ...prev, page: 1 }))
  }

  // Update URL when filters change (but not during tag search)
  useEffect(() => {
    // Skip URL updates when in search mode - search results are client-side only
    if (searchTags.length > 0) {
      return
    }

    const url = `/media?${queryParams(filters as unknown as Record<string, unknown>)}`

    if (isInitialRender.current) {
      // On initial render, just update URL without triggering navigation
      isInitialRender.current = false
      window.history.replaceState(null, "", url)
      return
    }

    // On subsequent changes, navigate to trigger server-side fetch
    router.push(url, { scroll: false })
  }, [filters, router, searchTags.length])

  const handleFilterChange = (newFilters: MediaLibraryFilters) => {
    setFilters(newFilters)
  }

  const handlePageChange = (_: React.ChangeEvent<unknown>, page: number) => {
    setFilters(prev => ({ ...prev, page }))
    // If in search mode, re-search with new page
    if (isSearchMode) {
      searchByTags(searchTags, page)
    }
  }

  const handleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleSelectAll = () => {
    setSelectedIds(new Set(images.map(img => img.id)))
  }

  const handleClearSelection = () => {
    setSelectedIds(new Set())
  }

  const handleDelete = async (id: string) => {
    const confirmed = await confirm({
      title: "Delete Image",
      message:
        "Are you sure you want to delete this image? This cannot be undone.",
      confirmText: "Delete",
      confirmColor: "error",
      destructive: true,
    })

    if (!confirmed) return

    try {
      await client.deleteMediaImage(id)
      toastSuccess("Image deleted")
      setSelectedIds(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
      fetchImages()
    } catch (error) {
      console.error("Failed to delete image:", error)
      toastError("Failed to delete image")
    }
  }

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return

    const confirmed = await confirm({
      title: "Delete Images",
      message: `Are you sure you want to delete ${selectedIds.size} images? This cannot be undone.`,
      confirmText: "Delete All",
      confirmColor: "error",
      destructive: true,
    })

    if (!confirmed) return

    try {
      const result = await client.bulkDeleteMediaImages(Array.from(selectedIds))
      const deletedCount = result.data.deleted.length
      const failedCount = result.data.failed.length

      if (failedCount > 0) {
        toastError(`Deleted ${deletedCount} images, ${failedCount} failed`)
      } else {
        toastSuccess(`Deleted ${deletedCount} images`)
      }

      setSelectedIds(new Set())
      fetchImages()
    } catch (error) {
      console.error("Failed to bulk delete images:", error)
      toastError("Failed to delete images")
    }
  }

  const handleDuplicate = async (id: string) => {
    try {
      await client.duplicateMediaImage(id)
      toastSuccess("Image duplicated")
      fetchImages()
    } catch (error) {
      console.error("Failed to duplicate image:", error)
      toastError("Failed to duplicate image")
    }
  }

  const handleDownload = (image: MediaImage) => {
    // Create a download link and trigger download
    const link = document.createElement("a")
    link.href = image.imagekit_url
    link.download = image.filename || `image-${image.id}.jpg`
    link.target = "_blank"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleBulkDownload = async () => {
    const selectedImages = images.filter(img => selectedIds.has(img.id))

    if (selectedImages.length === 0) return

    toastInfo(`Preparing ${selectedImages.length} images for download...`)

    try {
      const { default: JSZip } = await import("jszip")
      const zip = new JSZip()

      // Fetch all images and add to zip
      const fetchPromises = selectedImages.map(async (img, index) => {
        try {
          const response = await fetch(img.imagekit_url)
          const blob = await response.blob()

          // Generate unique filename
          const extension = img.content_type?.includes("png") ? "png" : "jpg"
          const filename =
            img.filename ||
            `${img.entity_name || "image"}-${index + 1}.${extension}`

          zip.file(filename, blob)
        } catch (error) {
          console.error(`Failed to fetch image ${img.id}:`, error)
        }
      })

      await Promise.all(fetchPromises)

      // Generate and download the zip file
      const zipBlob = await zip.generateAsync({ type: "blob" })
      const url = URL.createObjectURL(zipBlob)
      const link = document.createElement("a")
      link.href = url

      // Format campaign name for filename: replace spaces with dashes, truncate to 50 chars
      const campaignSlug = (campaign?.name || "media")
        .replace(/\s+/g, "-")
        .slice(0, 50)
      const dateStr = new Date().toISOString().split("T")[0]
      link.download = `${campaignSlug}-media-${dateStr}.zip`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      toastSuccess(`Downloaded ${selectedImages.length} images as zip`)
    } catch (error) {
      console.error("Failed to create zip:", error)
      toastError("Failed to download images")
    }
  }

  const handleShowDetails = (image: MediaImage) => {
    setDetailsImage(image)
    setDetailsOpen(true)
  }

  const handleCloseDetails = () => {
    setDetailsOpen(false)
    setDetailsImage(null)
  }

  const handleAttachClick = (id: string) => {
    const image = images.find(img => img.id === id)
    if (image) {
      setAttachImage(image)
      setAttachDialogOpen(true)
    }
  }

  const handleAttachClose = () => {
    setAttachDialogOpen(false)
    setAttachImage(null)
  }

  const handleAttach = async (
    entityType: MediaImageEntityType,
    entityId: string
  ) => {
    if (!attachImage) return

    try {
      await client.attachMediaImage(attachImage.id, entityType, entityId)
      toastSuccess("Image attached to entity")
      fetchImages()
    } catch (error) {
      console.error("Failed to attach image:", error)
      toastError("Failed to attach image")
      throw error
    }
  }

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <MainHeader
          title="Media Library"
          icon={<MediaIcon fontSize="large" />}
        />
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Chip
            label={`${stats.total} total`}
            size="small"
            variant="outlined"
          />
          <Chip
            label={`${stats.uploaded} uploaded`}
            size="small"
            color="primary"
            variant="outlined"
          />
          <Chip
            label={`${stats.ai_generated} AI`}
            size="small"
            color="secondary"
            variant="outlined"
          />
          <Chip
            label={`${stats.orphan} orphan`}
            size="small"
            color="warning"
            variant="outlined"
          />
          <Chip
            label={`${stats.attached} attached`}
            size="small"
            color="success"
            variant="outlined"
          />
        </Box>
      </Box>

      <Filter
        filters={filters}
        onFilterChange={handleFilterChange}
        searchTags={searchTags}
        onSearchTagsChange={handleSearchTagsChange}
        isSearchMode={isSearchMode}
      />

      {isGamemaster && (
        <BulkActions
          selectedCount={selectedIds.size}
          totalCount={images.length}
          onSelectAll={handleSelectAll}
          onClearSelection={handleClearSelection}
          onBulkDelete={handleBulkDelete}
          onBulkDownload={handleBulkDownload}
        />
      )}

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <Pagination
            count={totalPages}
            page={filters.page || 1}
            onChange={handlePageChange}
            variant="outlined"
            color="primary"
            shape="rounded"
            size="large"
          />
        </Box>
      )}

      <ImageGrid
        images={images}
        loading={loading}
        selectedIds={selectedIds}
        onSelect={handleSelect}
        onDelete={handleDelete}
        onDuplicate={handleDuplicate}
        onDownload={handleDownload}
        onShowDetails={handleShowDetails}
        onAttach={handleAttachClick}
        isGamemaster={isGamemaster}
      />

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={totalPages}
            page={filters.page || 1}
            onChange={handlePageChange}
            variant="outlined"
            color="primary"
            shape="rounded"
            size="large"
          />
        </Box>
      )}

      <ImageDetailsDialog
        image={detailsImage}
        open={detailsOpen}
        onClose={handleCloseDetails}
        onDelete={handleDelete}
        onDuplicate={handleDuplicate}
        onDownload={handleDownload}
        onAttach={handleAttachClick}
        isGamemaster={isGamemaster}
      />

      <AttachImageDialog
        image={attachImage}
        open={attachDialogOpen}
        onClose={handleAttachClose}
        onAttach={handleAttach}
      />
    </Box>
  )
}
