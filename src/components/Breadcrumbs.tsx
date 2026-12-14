import Link from "next/link"
import { headers } from "next/headers"
import { Breadcrumbs as MuiBreadcrumbs, Typography } from "@mui/material"
import NavigateNextIcon from "@mui/icons-material/NavigateNext"
import {
  AdventureName,
  SiteName,
  WeaponName,
  CharacterName,
  VehicleName,
  FightName,
  CampaignName,
  UserName,
  FactionName,
  SchtickName,
  PartyName,
  JunctureName,
} from "@/components/names"
import { extractId } from "@/lib/slug"
import type { Client } from "@/lib"

interface BreadcrumbItem {
  label: string | React.ReactNode
  path: string
}

async function fetchCrumbName(
  pathnames: string[],
  client: Client | null
): Promise<React.ReactNode | null> {
  if (!client) return null
  if (!pathnames || pathnames.length === 0) {
    console.warn("fetchCrumbName: pathnames is empty or undefined", {
      pathnames,
    })
    return null
  }

  // Handle routes like /characters/[id]/edit
  let id = pathnames.at(-1)
  const isAction = ["edit", "create", "import", "generate"].includes(id ?? "")
  if (isAction && pathnames.length > 1) {
    id = pathnames.at(-2) // Use second-to-last segment as ID
  }

  if (!id || id === pathnames[0]) return null
  const uuid = extractId(id)

  if (pathnames[0] === "weapons") {
    const response = await client.getWeapon({ id: uuid })
    return <WeaponName weapon={response.data} />
  }
  if (pathnames[0] === "parties") {
    const response = await client.getParty({ id: uuid })
    return <PartyName party={response.data} />
  }
  if (pathnames[0] === "junctures") {
    const response = await client.getJuncture({ id: uuid })
    return <JunctureName juncture={response.data} />
  }
  if (pathnames[0] === "schticks") {
    const response = await client.getSchtick({ id: uuid })
    return <SchtickName schtick={response.data} />
  }
  if (pathnames[0] === "factions") {
    const response = await client.getFaction({ id: uuid })
    return <FactionName faction={response.data} />
  }
  if (pathnames[0] === "vehicles") {
    const response = await client.getVehicle({ id: uuid })
    return <VehicleName vehicle={response.data} />
  }
  if (pathnames[0] === "characters") {
    if (id === "import") return "Import"
    if (id === "generate") return "Generate"
    if (id === "create") return "Create"
    const response = await client.getCharacter({ id: uuid })
    return <CharacterName character={response.data} />
  }
  if (pathnames[0] === "fights") {
    const response = await client.getFight({ id: uuid })
    return <FightName fight={response.data} />
  }
  if (pathnames[0] === "encounters") {
    const response = await client.getFight({ id: uuid })
    return <FightName fight={response.data} />
  }
  if (pathnames[0] === "sites") {
    const response = await client.getSite({ id: uuid })
    return <SiteName site={response.data} />
  }
  if (pathnames[0] === "campaigns") {
    const response = await client.getCampaign({ id: uuid })
    return <CampaignName campaign={response.data} />
  }
  if (pathnames[0] === "users") {
    const response = await client.getUser({ id: uuid })
    return <UserName user={response.data} />
  }
  if (pathnames[0] === "adventures") {
    const response = await client.getAdventure({ id: uuid })
    return <AdventureName adventure={response.data} />
  }
  return null
}

export default async function Breadcrumbs({
  client,
}: {
  client: Client | null
}) {
  const labelMap: { [key: string]: string } = {
    adventures: "Adventures",
    characters: "Characters",
    vehicles: "Vehicles",
    fights: "Fights",
    campaigns: "Campaigns",
    users: "Users",
    home: "Home",
    factions: "Factions",
    weapons: "Weapons",
    schticks: "Schticks",
    parties: "Parties",
    sites: "Sites",
  }

  // Infer pathnames from custom header
  const headersState = await headers()
  const pathname = headersState.get("x-pathname") || ""
  const pathnames = pathname.split("/").filter(Boolean)

  if (!pathnames || pathnames.length === 0) {
    return null
  }

  // Handle routes like /characters/[id]/edit
  const isAction = ["edit", "create", "import", "generate"].includes(
    pathnames.at(-1) ?? ""
  )
  const displayPathnames =
    isAction && pathnames.length > 1 ? pathnames.slice(0, -1) : pathnames

  const crumbName = await fetchCrumbName(pathnames, client).catch(error => {
    console.error("Error fetching breadcrumb name:", error)
    return null
  })

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const items: BreadcrumbItem[] = [{ label: "Home", path: "/" }]
    let currentPath = ""

    for (const [index, segment] of displayPathnames.entries()) {
      currentPath += `/${segment}`
      let label: React.ReactNode =
        labelMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1)
      if (index === displayPathnames.length - 1 && crumbName) {
        label = crumbName
      }
      items.push({ label, path: currentPath })
    }

    return items
  }

  const breadcrumbs = getBreadcrumbs()

  if (breadcrumbs.length === 1) return null

  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon fontSize="small" sx={{ color: "#fff" }} />}
      aria-label="breadcrumb"
      sx={{ mb: 2 }}
    >
      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1
        return isLast ? (
          <Typography key={item.path} color="#fff">
            {item.label}
          </Typography>
        ) : (
          <Link
            key={item.path}
            href={item.path}
            passHref
            style={{
              textDecoration: "none",
              color: "#fff",
            }}
          >
            <Typography
              component="span"
              sx={{
                color: "#fff",
                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              {item.label}
            </Typography>
          </Link>
        )
      })}
    </MuiBreadcrumbs>
  )
}
