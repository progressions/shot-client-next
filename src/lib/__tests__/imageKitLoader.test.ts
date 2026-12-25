import { imageKitLoader } from "@/lib/imageKitLoader"

const BASE = "https://ik.imagekit.io/demo/a.png"

describe("imageKitLoader", () => {
  it("adds a resize to a plain URL", () => {
    expect(imageKitLoader({ src: BASE, width: 640 })).toBe(
      `${BASE}?tr=w-640,c-at_max`
    )
  })

  it("keeps other query parameters", () => {
    expect(imageKitLoader({ src: `${BASE}?updatedAt=1`, width: 640 })).toBe(
      `${BASE}?updatedAt=1&tr=w-640,c-at_max`
    )
  })

  it("chains after an existing transform", () => {
    expect(
      imageKitLoader({ src: `${BASE}?tr=ar-16-9,c-at_max&v=2`, width: 640 })
    ).toBe(`${BASE}?tr=ar-16-9,c-at_max:w-640,c-at_max&v=2`)
  })
})
