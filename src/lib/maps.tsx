import { buildSluggedId } from "@/lib/slug"

export function getUrl(className: string, id: string, name?: string) {
  const urlMap: { [key: string]: string } = {
    Adventure: `/adventures/${buildSluggedId(name, id)}`,
    Fight: `/fights/${buildSluggedId(name, id)}`,
    Character: `/characters/${buildSluggedId(name, id)}`,
    Vehicle: `/vehicles/${buildSluggedId(name, id)}`,
    Schtick: `/schticks/${buildSluggedId(name, id)}`,
    Weapon: `/weapons/${buildSluggedId(name, id)}`,
    Site: `/sites/${buildSluggedId(name, id)}`,
    Party: `/parties/${buildSluggedId(name, id)}`,
    Faction: `/factions/${buildSluggedId(name, id)}`,
    Juncture: `/junctures/${buildSluggedId(name, id)}`,
    User: `/users/${buildSluggedId(name, id)}`,
    Campaign: `/campaigns/${buildSluggedId(name, id)}`,
  }
  return urlMap[className] || "#"
}

export const collectionNames: Record<string, string> = {
  Adventure: "adventures",
  Fight: "fights",
  Character: "characters",
  Vehicle: "vehicles",
  Schtick: "schticks",
  Weapon: "weapons",
  Site: "sites",
  Party: "parties",
  Faction: "factions",
  Juncture: "junctures",
  User: "users",
  Campaign: "campaigns",
}
