"use client"

import type { Site } from "@/types"
import { Icon, InfoLink, Manager } from "@/components/ui"

type MembersListProperties = {
  site: Site
  setSite: (site: Site) => void
}

export default function MembersList({ site, setSite }: MembersListProperties) {
  return (
    <Manager
      icon={<Icon keyword="Characters" size="24" />}
      parentEntity={site}
      childEntityName="Character"
      title="Site Members"
      description={
        <>
          A <InfoLink href="/sites" info="Feng Shui Site" /> is a location whose
          energy flow produces powerful <InfoLink info="Chi" /> for those{" "}
          <InfoLink info="Attuned" /> to it.{" "}
        </>
      }
      onListUpdate={setSite}
    />
  )
}
