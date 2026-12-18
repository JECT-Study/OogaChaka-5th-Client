export type CharacterStage = 1 | 2 | 3 | 4;

export type AccessoryKind = 'SANTA' | 'KINDERGARTEN' | 'PARTY' | 'SUNGLASSES' | 'FLOWER';

export type EquipSlot = 'HEAD' | 'BODY' | 'ACCESSORY';

export interface Accessory {
  accessoryId: number;
  itemId?: number;
  kind: AccessoryKind | null;
  name: string;
  description: string;
  imageUrl: string | null;
  equipSlot: EquipSlot | string;
}

export type EquippedAccessory = Pick<Accessory, 'kind' | 'imageUrl'>;

export interface CharacterEquipment {
  equipSlot: EquipSlot | string;
  inventoryId: number;
  itemId: number;
  name: string;
  imageUrl: string | null;
}

export interface CharacterGrowth {
  stageStartExp: number;
  nextStageExp: number;
  progressPercent: number;
  isMaxStage: boolean;
}

export interface CharacterDetailResponse {
  characterId: number;
  name: string;
  growthStage: string;
  exp: number;
  hatchedAt: string | null;
  createdAt: string;
  growth: CharacterGrowth;
  equipment: CharacterEquipment[];
}

export interface InventoryItemResponse {
  inventoryId: number;
  itemId: number;
  name: string;
  description: string | null;
  imageUrl: string | null;
  price: number;
  equipSlot: EquipSlot | string;
  isActive: boolean;
  isEquipped: boolean;
  acquiredAt: string;
}

export interface CharacterItemResponse {
  itemId: number;
  name: string;
  description: string | null;
  imageUrl: string | null;
  price: number;
  equipSlot: EquipSlot | string;
  isActive: boolean;
  isOwned: boolean;
}

export interface InventoryPage {
  items: InventoryItemResponse[];
  page: number;
  size: number;
  totalElements: number;
}

export interface ChildCharacter {
  nickname: string;
  stage: CharacterStage;
  stageName: string;
  nextStageName: string | null;
  currentXp: number;
  targetXp: number;
  nextLevel: number;
  remainingMissions: number | null;
  equippedAccessoryId: number | null;
  accessories: Accessory[];
  canDrawGacha: boolean;
}

export interface GachaResult {
  accessory: Accessory;
}
