import { render, screen } from "@testing-library/react"
import "@testing-library/jest-dom"
import { MarketingLanding } from "../MarketingLanding"

jest.mock("next/font/google", () => ({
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
  it("renders the earthy cinematic hero, junctures, action reels, storyboard, and finale CTAs", () => {
    render(<MarketingLanding />)

    // Hero title & genre marquee
    expect(
      screen.getByRole("heading", { name: /Kick Down the Doors/i })
    ).toBeInTheDocument()
    expect(screen.getByText("Wuxia Sorcery")).toBeInTheDocument()
    expect(screen.getByText("Hong Kong Gunplay")).toBeInTheDocument()

    // All four eras + Netherworld & Wasteland crossroads
    expect(screen.getByText("690 AD")).toBeInTheDocument()
    expect(screen.getByText("1850s")).toBeInTheDocument()
    expect(screen.getByText("PRESENT DAY")).toBeInTheDocument()
    expect(screen.getByText("2056 AD")).toBeInTheDocument()
    expect(screen.getByText("The Netherworld Portals")).toBeInTheDocument()
    expect(screen.getByText("The Scorched Badlands")).toBeInTheDocument()

    // Action mechanics reels & storyboard scenes
    expect(
      screen.getByRole("heading", {
        name: /Run the Table Like an Action Director/i,
      })
    ).toBeInTheDocument()
    expect(screen.getByText("The Live Shot Counter")).toBeInTheDocument()
    expect(screen.getByText("Breakneck Vehicle Chases")).toBeInTheDocument()
    expect(
      screen.getByText("SCENE 01 // LIVE FIGHT TRACKER")
    ).toBeInTheDocument()

    // Primary register & login links
    const registerLinks = screen
      .getAllByRole("link")
      .filter(link => link.getAttribute("href") === "/register")
    const loginLinks = screen
      .getAllByRole("link")
      .filter(link => link.getAttribute("href") === "/login")

    expect(registerLinks.length).toBeGreaterThanOrEqual(2)
    expect(loginLinks.length).toBeGreaterThanOrEqual(2)
  })
})
