export type CharacterStage = 1 | 2 | 3 | 4;

export type AccessoryKind = 'SANTA' | 'KINDERGARTEN' | 'PARTY' | 'SUNGLASSES' | 'FLOWER';

export interface Accessory {
  accessoryId: number;
  kind: AccessoryKind;
  name: string;
  description: string;
}

export interface ChildCharacter {
  nickname: string;
  stage: CharacterStage;
  stageName: string;
  nextStageName: string | null;
  currentXp: number;
  targetXp: number;
  nextLevel: number;
  remainingMissions: number;
  equippedAccessoryId: number | null;
  accessories: Accessory[];
  canDrawGacha: boolean;
}

export interface GachaResult {
  accessory: Accessory;
}
