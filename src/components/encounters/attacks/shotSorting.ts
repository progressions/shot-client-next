import { CS } from "@/services"
import type { Character, Shot } from "@/types"

/**
 * Sort shots for target selection based on attacker type
 */
export const sortTargetShots = (
  shots: Shot[],
  attacker: Character | undefined
): Shot[] => {
  if (!attacker) return shots

  const attackerType = CS.type(attacker)
  const isNPCAttacker = ["Mook", "Featured Foe", "Boss", "Uber-Boss"].includes(
    attackerType
  )

  if (!isNPCAttacker) {
    // If attacker is not an NPC, return normal order
    return shots
  }

  // Sort: PCs first, then Allies, then others
  return [...shots].sort((a, b) => {
    const charA = a.character
    const charB = b.character

    if (!charA || !charB) return 0

    const typeA = CS.type(charA)
    const typeB = CS.type(charB)

    const isPC_A = typeA === "PC"
    const isPC_B = typeB === "PC"
    const isAlly_A = typeA === "Ally"
    const isAlly_B = typeB === "Ally"

    // PCs come first
    if (isPC_A && !isPC_B) return -1
    if (!isPC_A && isPC_B) return 1

    // Then Allies
    if (isAlly_A && !isAlly_B && !isPC_B) return -1
    if (!isAlly_A && isAlly_B && !isPC_A) return 1

    // Others remain in original order
    return 0
  })
}

/**
 * Find a character by ID in all shots (including hidden ones)
 * Used for player view where the player should see their own character even if hidden
 */
export const findCharacterInAllShots = (
  encounterShots: unknown[],
  characterId: string
): Character | null => {
  if (!encounterShots || !Array.isArray(encounterShots)) {
    return null
  }

  for (const shotGroupUnknown of encounterShots) {
    const shotGroup = shotGroupUnknown as Record<string, unknown>
    if (shotGroup.characters && Array.isArray(shotGroup.characters)) {
      const found = shotGroup.characters.find(
        (char: Character) => char.id === characterId
      )
      if (found) {
        return found
      }
    }
  }

  return null
}

/**
 * Get all visible shots from encounter
 */
export const getAllVisibleShots = (encounterShots: unknown[]): Shot[] => {
  const shots: Shot[] = []
  let index = 0

  // Handle undefined or null encounterShots
  if (!encounterShots || !Array.isArray(encounterShots)) {
    return shots
  }

  encounterShots.forEach(shotGroupUnknown => {
    const shotGroup = shotGroupUnknown as Record<string, unknown>
    // Only include if shot value is not null (not hidden)
    if (shotGroup.shot !== null && shotGroup.shot !== undefined) {
      if (shotGroup.characters && Array.isArray(shotGroup.characters)) {
        shotGroup.characters.forEach((char: Character) => {
          shots.push({
            ...shotGroup,
            character: char,
            characters: [char],
            // Add a unique index for handling duplicate names
            uniqueIndex: index++,
          } as Shot)
        })
      }
    }
  })

  return shots
}
