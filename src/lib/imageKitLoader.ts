import type { ImageLoaderProps } from "next/image"

/**
 * next/image loader that asks the ImageKit CDN for the width the browser needs.
 *
 * The resize runs as a chained step after any transform already in the URL, so
 * existing crops are unchanged. `c-at_max` never enlarges an image.
 */
export function imageKitLoader({ src, width }: ImageLoaderProps): string {
  const [base, query = ""] = src.split("?")
  const resize = `w-${width},c-at_max`
  const params = query.split("&").filter(Boolean)
  const index = params.findIndex(param => param.startsWith("tr="))

  if (index === -1) {
    params.push(`tr=${resize}`)
  } else {
    params[index] = `${params[index]}:${resize}`
  }

  return `${base}?${params.join("&")}`
}
