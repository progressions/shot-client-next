import type {
  Juncture,
  Faction,
  CharacterJson,
  Vehicle,
  Weapon,
  SkillValue,
  Character,
} from "@/types"
import {
  defaultJuncture,
  defaultFaction,
  defaultCharacter,
  DescriptionKeys,
} from "@/types"
import SharedService from "@/services/SharedService"

interface Service {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: (character: Character, ...arguments_: any[]) => Character
}

const CharacterService = {
  ...SharedService,

  chain: function (
    character: Character,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    calls: Array<[string, any[]]>
  ): Character {
    let char = character
    for (const [functionName, arguments_] of calls) {
      const unknownService = this as unknown
      const service = unknownService as Service

      char = service[functionName](char, ...arguments_)
    }
    return char
  },

  chainz: function (character: Character): ServiceChain {
    return new ServiceChain(character)
  },

  /* Writer functions, change the state */

  changeAttack: function (
    character: Character,
    mainOrSecondary: string,
    attackName: string
  ): Character {
    return {
      ...character,
      action_values: {
        ...character.action_values,
        [mainOrSecondary]: attackName,
      },
    }
  },

  changeAttackValue: function (
    character: Character,
    attackName: string,
    value: number
  ): Character {
    const newValue = parseInt(`${value}`, 10)
    return {
      ...character,
      action_values: {
        ...character.action_values,
        [attackName]: newValue,
      },
    }
  },

  changeFortuneType: function (
    character: Character,
    fortuneType: string
  ): Character {
    return {
      ...character,
      action_values: {
        ...character.action_values,
        FortuneType: fortuneType,
      },
    }
  },

  changeFortuneValue: function (
    character: Character,
    value: number
  ): Character {
    const newValue = parseInt(`${value}`, 10)
    return {
      ...character,
      action_values: {
        ...character.action_values,
        Fortune: newValue,
      },
    }
  },

  changeAppearance: function (character: Character, value: string): Character {
    return this.changeDescriptionValue(
      character,
      DescriptionKeys.Appearance,
      value
    )
  },

  changeDescriptionValue: function (
    character: Character,
    key: DescriptionKeys,
    value: string
  ): Character {
    return {
      ...character,
      description: {
        ...character.description,
        [key]: value,
      },
    }
  },

  // Take a Smackdown, reduced by Toughness
  takeSmackdown: function (
    character: Character,
    smackdown: number,
    initialToughness: number | undefined = undefined
  ): Character {
    const toughness =
      initialToughness == undefined
        ? this.toughness(character)
        : initialToughness
    if (this.isType(character, "Mook")) {
      return this.killMooks(character, smackdown)
    }

    const wounds = this.calculateWounds(character, smackdown, toughness)
    const originalWounds = this.wounds(character)
    const impairments = this.calculateImpairments(
      character,
      originalWounds,
      originalWounds + wounds
    )
    const updatedCharacter = this.addImpairments(character, impairments)
    return this.takeRawWounds(updatedCharacter, wounds)
  },

  // Take raw Wounds, ignoring Toughness
  takeRawWounds: function (character: Character, wounds: number): Character {
    const originalWounds = this.wounds(character)
    return this.updateWounds(character, Math.max(0, originalWounds + wounds))
  },

  healWounds: function (character: Character, wounds: number): Character {
    const originalWounds = this.wounds(character)
    const impairments = this.calculateImpairments(
      character,
      originalWounds - wounds,
      originalWounds
    )
    const updatedCharacter = this.addImpairments(character, -impairments)
    return this.updateWounds(
      updatedCharacter,
      Math.max(0, originalWounds - wounds)
    )
  },

  addDeathMarks: function (character: Character, value: number): Character {
    const deathMarks =
      (character?.action_values?.["Marks of Death"] as number) || 0
    return this.updateActionValue(
      character,
      "Marks of Death",
      Math.max(0, deathMarks + value)
    )
  },

  setDeathMarks: function (character: Character, value: number): Character {
    return this.updateActionValue(
      character,
      "Marks of Death",
      Math.max(0, value)
    )
  },

  updateWounds: function (character: Character, wounds: number): Character {
    const updatedCharacter = this.updateValue(
      character,
      "count",
      Math.max(0, wounds)
    )
    return this.updateActionValue(
      updatedCharacter,
      "Wounds",
      Math.max(0, wounds)
    )
  },

  updateSkill: function (
    character: Character,
    key: string,
    value: number
  ): Character {
    return {
      ...character,
      skills: {
        ...character.skills,
        [key]: value,
      },
    } as Character
  },

  // Restore Wounds to 0, Fortune to Max Fortune, Impairments to 0, Marks of Death to 0
  // Also clears up_check_required status
  fullHeal: function (character: Character): Character {
    if (this.isType(character, "Mook")) return character

    const maxFortune = this.maxFortune(character)
    let updatedCharacter = this.updateWounds(character, 0)
    updatedCharacter = this.updateActionValue(
      updatedCharacter,
      "Marks of Death",
      0
    )
    updatedCharacter = this.updateActionValue(
      updatedCharacter,
      "Fortune",
      maxFortune
    )
    updatedCharacter.impairments = 0

    // Clear up_check_required status
    const currentStatus = updatedCharacter.status || []
    updatedCharacter.status = currentStatus.filter(
      s => s !== "up_check_required"
    )

    return updatedCharacter
  },

  updateJuncture: function (
    character: Character,
    juncture: Juncture | null
  ): Character {
    return {
      ...character,
      juncture_id: juncture?.id || null,
      juncture: juncture || defaultJuncture,
    } as Character
  },

  updateFaction: function (
    character: Character,
    faction: Faction | null
  ): Character {
    return {
      ...character,
      faction_id: faction?.id || null,
      faction: faction || defaultFaction,
    } as Character
  },

  characterFromJson: function (json: CharacterJson): Character {
    return {
      ...defaultCharacter,
      name: json.name,
      wealth: json.wealth,
      action_values: {
        ...defaultCharacter.action_values,
        Type: json.type,
        MainAttack: json.mainAttack,
        [json.mainAttack]: json.attackValue,
        Defense: json.defense,
        Toughness: json.toughness,
        Speed: json.speed,
        Damage: json.damage,
      },
      description: {
        ...defaultCharacter.description,
        Background: json.description || "",
        Nicknames: json.nicknames || "",
        Age: json.age || "",
        Height: json.height || "",
        Weight: json.weight || "",
        "Hair Color": json.hairColor || "",
        "Eye Color": json.eyeColor || "",
        "Style of Dress": json.styleOfDress || "",
        Appearance: json.appearance || "",
        "Melodramatic Hook": json.melodramaticHook || "",
      },
    } as Character
  },

  /* Reader functions, don't change the state, just return values */

  // Adjusted for Impairment
  skill: function (character: Character, key: string): number {
    return (character.skills && (character.skills[key] as number)) || 7
  },

  mainAttack: function (character: Character): string {
    return this.otherActionValue(character, "MainAttack")
  },

  // Adjusted for Impairment
  mainAttackValue: function (character: Character): number {
    return this.actionValue(character, this.mainAttack(character))
  },

  secondaryAttack: function (character: Character): string {
    if (this.otherActionValue(character, "SecondaryAttack") === "null") {
      return ""
    }
    return this.otherActionValue(character, "SecondaryAttack")
  },

  // Adjusted for Impairment
  secondaryAttackValue: function (character: Character): number {
    return this.actionValue(character, this.secondaryAttack(character))
  },

  attackValues: function (character: Character): string[] {
    return [
      ...new Set(
        [this.mainAttack(character), this.secondaryAttack(character)].filter(
          key => this.actionValue(character, key) > 0
        )
      ),
    ]
  },

  damage: function (character: Character): number {
    return this.rawActionValue(character, "Damage")
  },

  fortune: function (character: Character): number {
    return this.rawActionValue(character, "Fortune")
  },

  fortuneType: function (character: Character): string {
    if (!character?.action_values) return "Fortune"
    return (character.action_values["FortuneType"] as string) || "Fortune"
  },

  maxFortuneLabel: function (character: Character): string {
    const fortuneType = this.fortuneType(character)
    return `Max ${fortuneType}`
  },

  // Not modified by Impairment
  maxFortune: function (character: Character): number {
    return this.rawActionValue(character, "Max Fortune")
  },

  archetype: function (character: Character): string {
    return this.otherActionValue(character, "Archetype")
  },

  wealth: function (character: Character): string {
    return String(character.wealth || "")
  },

  // Not modified by Impairment
  speed: function (character: Character): number {
    return this.rawActionValue(character, "Speed")
  },

  // Not modified by Impairment
  toughness: function (character: Character): number {
    return this.rawActionValue(character, "Toughness")
  },

  // Modified by Impairment
  defense: function (character: Character): number {
    return this.actionValue(character, "Defense")
  },

  marksOfDeath: function (character: Character): number {
    if (!character?.action_values) return 0
    return (character.action_values["Marks of Death"] as number) || 0
  },

  calculateWounds: function (
    character: Character,
    smackdown: number,
    adjustedToughness: number | undefined = undefined
  ): number {
    const toughness =
      adjustedToughness === undefined
        ? this.toughness(character)
        : adjustedToughness
    const wounds = Math.max(0, smackdown - toughness)

    return wounds
  },

  knownSkills: function (character: Character): SkillValue[] {
    return Object.entries(character.skills)
      .filter(([_name, value]: SkillValue) => (value as number) > 0)
      .map(([name, _value]: SkillValue) => [name, this.skill(character, name)])
  },

  wounds: function (character: Character): number {
    if (this.isType(character, "PC")) {
      return this.rawActionValue(character, "Wounds")
    }
    // NPCs and Mooks both use count field from Shot record
    return Math.max(0, character.count || 0)
  },

  seriousWounds: function (character: Character): boolean {
    return this.seriousPoints(character, this.wounds(character))
  },

  weapons: function (character: Character): Weapon[] {
    if (character.weapons && character.weapons.length > 0) {
      return character.weapons
    }
    return []
  },

  age: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.Age)
  },

  height: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.Height)
  },

  weight: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.Weight)
  },

  hairColor: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.HairColor)
  },

  eyeColor: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.EyeColor)
  },

  styleOfDress: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.StyleOfDress)
  },

  appearance: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.Appearance)
  },

  description: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.Appearance)
  },

  melodramaticHook: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.MelodramaticHook)
  },

  background: function (character: Character): string {
    return this.descriptionValue(character, DescriptionKeys.Background)
  },

  driving: function (character: Character): Vehicle | null {
    return (character.driving as Vehicle) || null
  },
}

class ServiceChain {
  character: Character

  constructor(character: Character) {
    this.character = character
  }

  updateActionValue(key: string, value: number): ServiceChain {
    this.character = CharacterService.updateActionValue(
      this.character,
      key,
      value
    )
    return this
  }

  updateWounds(value: number): ServiceChain {
    this.character = CharacterService.updateWounds(this.character, value)
    return this
  }

  done: () => Character = () => this.character
}

export default CharacterService
