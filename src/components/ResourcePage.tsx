import { Suspense } from "react"
import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { Box } from "@mui/material"
import { getServerClient, getPageParameters } from "@/lib/server"
import Breadcrumbs from "@/components/Breadcrumbs"
import { ListPageSkeleton } from "@/components/ui/skeletons"
import { User } from "@/types"

interface ResourcePageProps<T, F extends object = object> {
  resourceName: string
  fetchData: (
    client: NonNullable<Awaited<ReturnType<typeof getServerClient>>>,
    params: Record<string, unknown>
  ) => Promise<{ data: T }>
  validSorts: string[]
  getInitialFormData: (
    data: T,
    page: number,
    sort: string,
    order: string,
    search?: string,
    additionalParams?: Record<string, unknown>
  ) => F
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ListComponent: React.ComponentType<any>
  user?: User | null
}

export default async function ResourcePage<T, F extends object = object>({
  resourceName,
  fetchData,
  validSorts,
  getInitialFormData,
  ListComponent,
  searchParams,
  user: _user,
}: ResourcePageProps<T> & {
  searchParams: Promise<Record<string, string | undefined>>
}) {
  const client = await getServerClient()
  if (!client) {
    redirect("/login")
  }
  // Validate parameters with fixed defaults
  const params = await getPageParameters(searchParams, {
    validSorts,
    defaultSort: "created_at",
    defaultOrder: "desc",
  })
  const { page, sort, order, search, ...additionalParams } = params
  // Redirect if page is invalid
  if (page <= 0) {
    redirect(
      `/${resourceName}?page=1&sort=created_at&order=desc&search=${search}`
    )
  }
  // Fetch data with all parameters
  const response = await fetchData(client, params)
  const data = response.data
  // Detect mobile device
  const headersState = await headers()
  const userAgent = headersState.get("user-agent") || ""
  const initialIsMobile = /mobile/i.test(userAgent)
  // Prepare initial form data
  const initialFormData = getInitialFormData(
    data,
    page,
    sort,
    order,
    search,
    additionalParams
  )
  return (
    <Box
      sx={{
        justifyContent: "space-between",
        alignItems: "center",
        mb: 2,
        position: "relative",
      }}
    >
      <Suspense fallback={<ListPageSkeleton entityType={resourceName} />}>
        <Breadcrumbs client={client} />
      </Suspense>
      <Suspense
        fallback={
          <ListPageSkeleton
            entityType={resourceName}
            viewMode={initialIsMobile ? "mobile" : "table"}
            showSearch={true}
            showFilters={true}
            itemCount={8}
          />
        }
      >
        <ListComponent
          initialFormData={initialFormData}
          initialIsMobile={initialIsMobile}
        />
      </Suspense>
    </Box>
  )
}
