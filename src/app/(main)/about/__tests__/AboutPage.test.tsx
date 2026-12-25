import { render, screen } from "@testing-library/react"
import AboutPage from "../page"

describe("AboutPage", () => {
  it("describes the current Next.js 16 and Phoenix/Elixir technology stack", () => {
    render(<AboutPage />)

    expect(
      screen.getByText(/Built with Next\.js 16, Phoenix\/Elixir/i)
    ).toBeInTheDocument()
    expect(screen.queryByText(/Next\.js 15/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Ruby on Rails/i)).not.toBeInTheDocument()
  })
})
