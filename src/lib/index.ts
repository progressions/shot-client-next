import createClient from "@/lib/client/Client"

export type Client = ReturnType<typeof createClient>
export const Client = createClient
export { default as Api } from "@/lib/Api"
export { default as ApiV2 } from "@/lib/ApiV2"
export * from "@/lib/paginateArray"
export * from "@/lib/queryParams"
export * from "@/lib/errorHandler"
export * from "@/lib/getPageParameters"
export * from "@/lib/getFilterDefaults"
export * from "@/lib/permissions"
export { filterConfigs } from "@/lib/filterConfigs"
