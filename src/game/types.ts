export type ItemCategory =
  | 'bakery'
  | 'garden'
  | 'tools'
  | 'coffee'
  | 'football'
  | 'tech'
  | 'dolls'
  | 'penguins'
  | 'art'
  | 'music'
  | 'picnic'
  | 'camping'
  | 'marine'
  | 'potions'
  | 'astronomy'
  | 'jewelry';
export type BonusCategory =
  | 'coin'
  | 'energy'
  | 'xp'
  | 'boostEnergy'
  | 'boostRecharge'
  | 'boostUpgrade';
export type ChainId = ItemCategory | BonusCategory;

export type GeneratorId =
  | 'gen_bakery'
  | 'gen_garden'
  | 'gen_tools'
  | 'gen_coffee'
  | 'gen_football'
  | 'gen_tech'
  | 'gen_dolls'
  | 'gen_penguins'
  | 'gen_art'
  | 'gen_music'
  | 'gen_picnic'
  | 'gen_camping'
  | 'gen_marine'
  | 'gen_potions'
  | 'gen_astronomy'
  | 'gen_jewelry';

export type BoardEntityKind = 'item' | 'generator' | 'bonus' | 'genPart';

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
  // Bubble fields (Playducky-style bonus duplicate bubble after merging)
  isBubble?: boolean;
  bubbleExpiresAt?: number; // epoch ms
  bubbleGemCost?: number;
  // Transient UI animation tag
  anim?: 'spawn' | 'merge' | 'shake' | 'hint' | 'press' | 'settle';
  spawnFromIdx?: number; // source generator cell index for parabolic hop animation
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
  rewardStars: number;
}

export interface TownTask {
  id: string;
  chapter: number; // 1..4
  title: string;
  description: string;
  storyNote: string;
  cost: number; // coins OR stars (we use stars for adventure chapters!)
  costCurrency: 'stars' | 'coins';
  rewardGems: number;
  rewardEnergy: number;
  completed: boolean;
}

export interface ParcelItem {
  id: string;
  label: string;
  item: Omit<BoardItem, 'id' | 'anim'>;
}

export type DailyQuestMetric = 'merges' | 'orders' | 'energySpent' | 'spawns';

export interface DailyQuest {
  id: string;
  title: string;
  metric: DailyQuestMetric;
  target: number;
  progress: number;
  rewardCoins: number;
  rewardGems: number;
  rewardEnergy: number;
  rewardBonusItem?: { chainId: BonusCategory; level: number };
  claimed: boolean;
}

export interface StickerDef {
  id: string;
  title: string;
  description: string;
  chainId: ChainId;
  level: number;
  rewardGems: number;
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
  | 'daily'
  | 'itemInfo';

export type BackdropId = 'workshop' | 'meadow' | 'evening' | 'winter';

export interface BackdropDef {
  id: BackdropId;
  title: string;
  description: string;
  imageUrl: string;
  unlockLabel: string;
  bgColor: string;
  overlayGradient: string;
  frameGradient: string;
  frameShadow: string;
  gridBg: string;
}

export interface LoginRewardDef {
  day: number;
  label: string;
  coins: number;
  gems: number;
  energy: number;
  dice: number;
  parcel?: { chainId: BonusCategory; level: number; label: string };
}

export interface SeasonTierDef {
  tier: number;
  pointsNeeded: number;
  rewardCoins: number;
  rewardGems: number;
  rewardEnergy: number;
  rewardDice: number;
  bonusItem?: { chainId: BonusCategory; level: number; label: string };
}

export interface RollTileDef {
  index: number;
  label: string;
  kind: 'coins' | 'gems' | 'energy' | 'stars' | 'dice' | 'parcel';
  amount: number;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

export interface WheelSliceDef {
  index: number;
  label: string;
  kind: 'coins' | 'gems' | 'energy' | 'stars' | 'dice' | 'parcel';
  amount: number;
  bgColor: string;
  textColor: string;
}

export interface SaveState {
  version: number;
  board: (BoardItem | null)[]; // length 63 (7x9)
  storage: (BoardItem | null)[];
  storageCapacity: number;
  parcels: ParcelItem[]; // reward queue waiting to drop onto the board
  orders: Order[];
  coins: number;
  gems: number;
  stars: number; // Playducky adventure stars earned from orders
  energy: number;
  maxEnergy: number;
  lastEnergyAt: number;
  xp: number;
  level: number;
  discovered: string[]; // keys like "bakery:1"
  claimedDiscoveries: string[];
  claimedStickers: string[];
  townTasks: TownTask[];
  completedOrdersCount: number;
  totalMergesCount: number;
  totalSpawnsCount: number;
  totalEnergySpent: number;
  unlockedWebsCount: number;
  dailyDate: string; // YYYY-MM-DD
  dailyQuests: DailyQuest[];
  dailyFreeEnergyClaimed: boolean;
  // Playducky Roll & Win mini-event
  dice: number;
  rollPosition: number;
  rollLaps: number;
  // Playducky Season Pass track
  seasonPoints: number;
  claimedSeasonTiers: number[];
  // Unlockable storybook backgrounds
  selectedBackdrop: BackdropId;
  unlockedBackdrops: BackdropId[];
  // Energy multiplier boost (x1 / x2)
  energyBoost: 1 | 2;
  // 7-day login reward calendar
  loginStreakDay: number; // 0..7 claimed days
  lastLoginClaimDate: string; // YYYY-MM-DD or ''
  // Playducky bonus Piggy Bank (fills via orders & merges, cracks open free!)
  piggyProgress: number;
  // Daily Lucky Wheel free spin
  lastWheelSpinDate: string; // YYYY-MM-DD or ''
  // Order rush streak bonus
  orderStreak: number;
  lastOrderCompletedAt: number;
  // Star Chest milestone in Chapters (fills with adventure stars earned!)
  starChestProgress: number;
  // Timed infinite energy booster end timestamp (epoch ms)
  infiniteEnergyUntil?: number;
  // Beginner guided tutorial (0..3 active steps, 4 reward ready, 5 completed/skipped)
  tutorialStep: number;
  muted: boolean;
}
