import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import { MarketingLanding } from "../MarketingLanding"

jest.mock("next/font/google", () => ({
  Rye: () => ({ style: { fontFamily: "Rye" } }),
  Cinzel: () => ({ style: { fontFamily: "Cinzel" } }),
  Oswald: () => ({ style: { fontFamily: "Oswald" } }),
  Source_Serif_4: () => ({ style: { fontFamily: "Source Serif 4" } }),
}))

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({
    alt,
    src,
  }: {
    alt: string
    src: string
    [key: string]: unknown
  }) => <img alt={alt} src={src} />,
}))

describe("MarketingLanding", () => {
  it("renders the pulp-parchment hero collage, perforated era stamps, honest mechanics, and real app screens", () => {
    render(<MarketingLanding />)

    // Hero woodblock title, ribbon, and grounded subtitle
    expect(
      screen.getByRole("heading", { level: 1, name: /CHI WAR/i })
    ).toBeInTheDocument()
    expect(screen.getByLabelText("Action Across Every Era")).toBeInTheDocument()
    expect(
      screen.getByRole("heading", {
        name: /The Feng Shui 2 Campaign & Live Fight Tracker/i,
      })
    ).toBeInTheDocument()

    // All four perforated era stamps + Netherworld hub
    expect(screen.getByText("690 AD")).toBeInTheDocument()
    expect(screen.getByText("Wuxia")).toBeInTheDocument()
    expect(screen.getByText("1850s")).toBeInTheDocument()
    expect(screen.getByText("Shaolin")).toBeInTheDocument()
    expect(screen.getByText("Gunplay")).toBeInTheDocument()
    expect(screen.getByText("2056")).toBeInTheDocument()
    expect(
      screen.getByRole("heading", {
        name: /Four Junctures Linked Through the Netherworld/i,
      })
    ).toBeInTheDocument()

    // Numbered 01 / 02 / 03 real mechanics & real web app screenshot frames
    expect(
      screen.getByRole("heading", {
        name: /Built for Breakneck Table Action/i,
      })
    ).toBeInTheDocument()
    expect(
      screen.getByText("Live 3-Shot Initiative Counter")
    ).toBeInTheDocument()
    expect(screen.getByText("Full-Throttle Vehicle Chases")).toBeInTheDocument()
    expect(
      screen.getByText("Archetypes, Schticks & Factions")
    ).toBeInTheDocument()
    expect(screen.getByText("Live Combat Tracker")).toBeInTheDocument()
    expect(screen.getByText("Character Sheet View")).toBeInTheDocument()
    expect(screen.getByText("Campaign Dashboard")).toBeInTheDocument()
    expect(screen.getByText("Character & NPC Builder")).toBeInTheDocument()

    // Real routes only (/register, /login, /documentation, /about, /support)
    const links = screen.getAllByRole("link")
    const hrefs = links.map(link => link.getAttribute("href"))
    expect(hrefs.filter(h => h === "/register").length).toBeGreaterThanOrEqual(
      2
    )
    expect(hrefs.filter(h => h === "/login").length).toBeGreaterThanOrEqual(2)
    expect(hrefs).toContain("/documentation")
    expect(hrefs).toContain("/about")
    expect(hrefs).toContain("/support")
  })

  it("never advertises nonexistent mobile apps, pre-orders, books, or coming-soon features", () => {
    const { container } = render(<MarketingLanding />)
    const text = container.textContent || ""

    expect(text).not.toMatch(/mobile app/i)
    expect(text).not.toMatch(/\bmobile\b/i)
    expect(text).not.toMatch(/coming soon/i)
    expect(text).not.toMatch(/pre-?order/i)
    expect(text).not.toMatch(/order now/i)
    expect(text).not.toMatch(/quickstart/i)
    expect(text).not.toMatch(/companion book/i)
    expect(text).not.toMatch(/gm screen/i)
    expect(text).not.toMatch(/download/i)
  })
})
