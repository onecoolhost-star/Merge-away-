export type ItemCategory =
  | 'bakery'
  | 'garden'
  | 'tools'
  | 'coffee'
  | 'football'
  | 'tech'
  | 'dolls'
  | 'penguins';
export type BonusCategory = 'coin' | 'energy' | 'xp';
export type ChainId = ItemCategory | BonusCategory;

export type GeneratorId =
  | 'gen_bakery'
  | 'gen_garden'
  | 'gen_tools'
  | 'gen_coffee'
  | 'gen_football'
  | 'gen_tech'
  | 'gen_dolls'
  | 'gen_penguins';

export type BoardEntityKind = 'item' | 'generator' | 'bonus';

export interface BoardItem {
  id: string;
  kind: BoardEntityKind;
  chainId: ChainId;
  level: number;
  locked?: boolean; // Cobwebbed/dusty — can receive matching merge to unlock
  // Generator fields
  charges?: number;
  maxCharges?: number;
  rechargeAt?: number | null; // epoch ms when next charge restores
  // Transient UI animation tag
  anim?: 'spawn' | 'merge' | 'shake';
}

export interface ChainItemDef {
  level: number;
  name: string;
  sellValue: number;
  collectValue?: number; // for bonus items (coin/energy/xp amount)
}

export interface ChainDef {
  id: ChainId;
  title: string;
  kind: 'item' | 'bonus';
  accent: string;
  bgTint: string;
  items: ChainItemDef[];
}

export interface GeneratorDef {
  id: GeneratorId;
  name: string;
  chainId: ItemCategory;
  description: string;
  maxCharges: number;
  rechargeMs: number;
  accent: string;
  bgTint: string;
  unlockLevel: number;
}

export interface CitizenDef {
  id: 'baker' | 'gardener' | 'carpenter' | 'barista';
  name: string;
  role: string;
  avatarUrl: string;
  initials: string;
  fallbackColor: string;
  greetings: string[];
}

export interface OrderRequirement {
  chainId: ItemCategory;
  level: number;
  count: number;
}

export interface Order {
  id: string;
  citizenId: CitizenDef['id'];
  greeting: string;
  requirements: OrderRequirement[];
  rewardCoins: number;
  rewardXp: number;
  rewardGems: number;
}

export interface TownTask {
  id: string;
  title: string;
  description: string;
  cost: number;
  rewardGems: number;
  rewardEnergy: number;
  completed: boolean;
}

export interface FloatingFeedback {
  id: string;
  cellIndex: number;
  text: string;
  color: string;
}

export interface BurstParticle {
  id: string;
  cellIndex: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
}

export type GameScreen = 'TITLE_MENU' | 'PLAYING';

export interface InfoTarget {
  kind: BoardEntityKind;
  chainId: ChainId;
  level: number;
}

export type ActiveModal =
  | 'none'
  | 'storage'
  | 'collection'
  | 'energy'
  | 'reset'
  | 'levelup'
  | 'town'
  | 'itemInfo';

export interface SaveState {
  version: number;
  board: (BoardItem | null)[]; // length 49 (7x7)
  storage: (BoardItem | null)[];
  storageCapacity: number;
  orders: Order[];
  coins: number;
  gems: number;
  energy: number;
  maxEnergy: number;
  lastEnergyAt: number;
  xp: number;
  level: number;
  discovered: string[]; // keys like "bakery:1"
  claimedDiscoveries: string[];
  townTasks: TownTask[];
  completedOrdersCount: number;
  totalMergesCount: number;
  muted: boolean;
}
