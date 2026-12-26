import {
  BOARD_COLS,
  BOARD_SIZE,
  BUBBLE_DURATION_MS,
  CITIZENS,
  ENERGY_RECHARGE_MS,
  GENERATORS,
  INITIAL_TOWN_TASKS,
  MAX_ENERGY,
  MAX_GEN_PART_LEVEL,
  MAX_GENERATOR_LEVEL,
  createDailyQuests,
  getGeneratorStats,
  getItemDef,
  getMaxLevel,
  getTodayKey,
} from './catalog';
import {
  BoardItem,
  BonusCategory,
  DailyQuestMetric,
  GeneratorId,
  ItemCategory,
  Order,
  OrderRequirement,
  ParcelItem,
  SaveState,
} from './types';

export const SAVE_KEY = 'maisternya_zlyttya_v1';

let uidCounter = 1;
export function createUid(prefix = 'i'): string {
  uidCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${uidCounter}`;
}

export function createGenerator(id: GeneratorId, locked = false, level = 1): BoardItem {
  const def = GENERATORS[id];
  const stats = getGeneratorStats(def, level);
  return {
    id: createUid('gen'),
    kind: 'generator',
    chainId: def.chainId,
    level: stats.level,
    locked,
    charges: stats.maxCharges,
    maxCharges: stats.maxCharges,
    rechargeAt: null,
  };
}

export function createItem(chainId: ItemCategory, level: number, locked = false): BoardItem {
  return {
    id: createUid('itm'),
    kind: 'item',
    chainId,
    level,
    locked,
  };
}

export function createBonus(chainId: BonusCategory, level: number): BoardItem {
  return {
    id: createUid('bon'),
    kind: 'bonus',
    chainId,
    level,
  };
}

export function createGenPart(chainId: ItemCategory, level: number, locked = false): BoardItem {
  return {
    id: createUid('prt'),
    kind: 'genPart',
    chainId,
    level: Math.max(1, Math.min(MAX_GEN_PART_LEVEL, level)),
    locked,
  };
}

export function createBubble(
  chainId: ItemCategory,
  level: number,
  now = Date.now()
): BoardItem {
  const gemCost = Math.max(2, Math.min(18, level * 2 - 2));
  return {
    id: createUid('bub'),
    kind: 'item',
    chainId,
    level,
    isBubble: true,
    bubbleExpiresAt: now + BUBBLE_DURATION_MS,
    bubbleGemCost: gemCost,
    anim: 'spawn',
  };
}

export function createParcel(label: string, item: Omit<BoardItem, 'id' | 'anim'>): ParcelItem {
  return {
    id: createUid('prc'),
    label,
    item,
  };
}

export function incrementDailyProgress(
  state: SaveState,
  metric: DailyQuestMetric,
  delta = 1
): SaveState['dailyQuests'] {
  return state.dailyQuests.map((q) => {
    if (q.metric !== metric || q.claimed) return q;
    return { ...q, progress: Math.min(q.target, q.progress + delta) };
  });
}

export function findHintPair(board: (BoardItem | null)[]): [number, number] | null {
  const byKey = new Map<string, number[]>();
  for (let i = 0; i < board.length; i += 1) {
    const cell = board[i];
    if (!cell || cell.isBubble) continue;
    if (cell.kind === 'generator') {
      if (cell.locked || cell.level >= MAX_GENERATOR_LEVEL) continue;
    } else {
      const maxMergeLevel =
        cell.kind === 'genPart' ? MAX_GEN_PART_LEVEL : getMaxLevel(cell.chainId) - 1;
      if (cell.level > maxMergeLevel) continue;
    }
    const key = `${cell.kind}:${cell.chainId}:${cell.level}`;
    const list = byKey.get(key) ?? [];
    list.push(i);
    byKey.set(key, list);
  }
  // Prefer pairs where at least one is unlocked and the other unlocks a cobwebbed cell
  let fallback: [number, number] | null = null;
  for (const list of byKey.values()) {
    if (list.length < 2) continue;
    const unlocked = list.filter((idx) => !board[idx]?.locked);
    const locked = list.filter((idx) => board[idx]?.locked);
    if (unlocked.length >= 1 && locked.length >= 1) {
      return [unlocked[0], locked[0]];
    }
    if (unlocked.length >= 2 && !fallback) {
      fallback = [unlocked[0], unlocked[1]];
    }
  }
  return fallback;
}

export function discoveryKey(chainId: string, level: number): string {
  return `${chainId}:${level}`;
}

export function getUnlockedCategories(
  board: (BoardItem | null)[],
  _level: number,
  storage: (BoardItem | null)[] = []
): ItemCategory[] {
  const cats = new Set<ItemCategory>();
  const allGenDefs = Object.values(GENERATORS);
  const allCells = [...board, ...storage];
  for (const def of allGenDefs) {
    const hasActiveGenerator = allCells.some(
      (c) => c && c.kind === 'generator' && c.chainId === def.chainId && !c.locked
    );
    if (hasActiveGenerator) {
      cats.add(def.chainId);
    }
  }
  if (cats.size === 0) {
    cats.add('bakery');
    cats.add('garden');
  }
  return Array.from(cats);
}

const CITIZEN_BY_CAT: Record<ItemCategory, keyof typeof CITIZENS> = {
  bakery: 'baker',
  garden: 'gardener',
  tools: 'carpenter',
  coffee: 'barista',
  football: 'carpenter',
  tech: 'barista',
  dolls: 'baker',
  penguins: 'gardener',
  art: 'baker',
  music: 'barista',
  picnic: 'gardener',
  camping: 'carpenter',
  marine: 'carpenter',
  potions: 'gardener',
  astronomy: 'barista',
  jewelry: 'baker',
};

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateOrder(
  unlockedCategories: ItemCategory[],
  playerLevel: number,
  existingIds: string[] = [],
  completedOrdersCount = 0
): Order {
  // Effective difficulty ramps smoothly with player level and completed orders
  const difficulty = Math.max(1, playerLevel + Math.floor(completedOrdersCount / 5) * 0.45);

  const primaryCat = unlockedCategories[randomInt(0, unlockedCategories.length - 1)];

  let minTier = 2;
  let maxTier = 3;
  let secondChance = 0;
  let secondMaxTier = 2;
  let tripleChance = 0;
  let tripleMaxTier = 3;
  let pairChance = 0;

  if (difficulty < 2.5) {
    // Stage 1 (Lv 1–2): Gentle onboarding
    minTier = 2;
    maxTier = 3;
    secondChance = 0;
  } else if (difficulty < 4.5) {
    // Stage 2 (Lv 3–4): Intro dual orders
    minTier = 2;
    maxTier = 4;
    secondChance = 0.3;
    secondMaxTier = 3;
  } else if (difficulty < 7) {
    // Stage 3 (Lv 5–6): Pairs & mid-tier requests
    minTier = 3;
    maxTier = 5;
    secondChance = 0.48;
    secondMaxTier = 4;
    pairChance = 0.24;
  } else if (difficulty < 10) {
    // Stage 4 (Lv 7–9): Solid mid-game variety
    minTier = 4;
    maxTier = 6;
    secondChance = 0.62;
    secondMaxTier = 4;
    pairChance = 0.3;
  } else if (difficulty < 14) {
    // Stage 5 (Lv 10–13): First triple master orders
    minTier = 4;
    maxTier = 7;
    secondChance = 0.7;
    secondMaxTier = 5;
    tripleChance = 0.25;
    tripleMaxTier = 4;
    pairChance = 0.32;
  } else if (difficulty < 20) {
    // Stage 6 (Lv 14–19): Challenging late-mid tier
    minTier = 5;
    maxTier = 8;
    secondChance = 0.76;
    secondMaxTier = 6;
    tripleChance = 0.3;
    tripleMaxTier = 5;
    pairChance = 0.35;
  } else if (difficulty < 26) {
    // Stage 7 (Lv 20–25): High-tier mastery
    minTier = 5;
    maxTier = 9;
    secondChance = 0.82;
    secondMaxTier = 6;
    tripleChance = 0.35;
    tripleMaxTier = 5;
    pairChance = 0.36;
  } else {
    // Stage 8 (Lv 26+): Endgame — occasional trophy Lv 11–12 orders!
    const isTrophyOrder = Math.random() < 0.18;
    minTier = isTrophyOrder ? 10 : 6;
    maxTier = isTrophyOrder ? 12 : 10;
    secondChance = isTrophyOrder ? 0.35 : 0.85;
    secondMaxTier = isTrophyOrder ? 5 : 7;
    tripleChance = isTrophyOrder ? 0 : 0.4;
    tripleMaxTier = 6;
    pairChance = 0.36;
  }

  const primaryMax = getMaxLevel(primaryCat);
  const clampedMin = Math.min(minTier, primaryMax);
  const clampedMax = Math.min(maxTier, primaryMax);
  const primaryLevel = randomInt(clampedMin, Math.max(clampedMin, clampedMax));
  const requirements: OrderRequirement[] = [
    { chainId: primaryCat, level: primaryLevel, count: 1 },
  ];

  const shouldAddSecond =
    unlockedCategories.length > 1 && Math.random() < secondChance;
  if (shouldAddSecond) {
    const others = unlockedCategories.filter((c) => c !== primaryCat);
    const secondCat = others[randomInt(0, others.length - 1)];
    const secondMax = getMaxLevel(secondCat);
    // Keep reduced-chance 8-level chains slightly softer when picked as secondary items
    const rareSoftCap = secondMax <= 8 ? Math.min(secondMaxTier, Math.max(2, secondMax - 1)) : secondMaxTier;
    const secondCap = Math.min(rareSoftCap, primaryLevel, secondMax);
    const secondLevel = randomInt(2, Math.max(2, secondCap));
    requirements.push({ chainId: secondCat, level: secondLevel, count: 1 });
  }

  // On higher stages (10+), occasionally issue a 3-item master order
  if (
    tripleChance > 0 &&
    unlockedCategories.length >= 3 &&
    requirements.length === 2 &&
    Math.random() < tripleChance
  ) {
    const used = new Set(requirements.map((r) => r.chainId));
    const thirds = unlockedCategories.filter((c) => !used.has(c));
    if (thirds.length > 0) {
      const thirdCat = thirds[randomInt(0, thirds.length - 1)];
      const thirdCap = Math.min(tripleMaxTier, getMaxLevel(thirdCat));
      requirements.push({
        chainId: thirdCat,
        level: randomInt(3, Math.max(3, thirdCap)),
        count: 1,
      });
    }
  }

  // Occasionally require a pair of a single mid-tier item for tactical variety
  if (
    pairChance > 0 &&
    requirements.length === 1 &&
    primaryLevel <= 5 &&
    Math.random() < pairChance
  ) {
    requirements[0].count = 2;
  }

  let rewardCoins = 0;
  let rewardXp = 0;
  for (const req of requirements) {
    const item = getItemDef(req.chainId, req.level);
    rewardCoins += Math.round((item.sellValue * 1.85 + req.level * 3) * req.count);
    // Mild exponential XP bonus so high-tier merges (Lv 6–12) feel genuinely rewarding
    const xpPerItem = req.level * 6 + Math.pow(Math.max(0, req.level - 4), 1.65) * 4 + 4;
    rewardXp += Math.round(xpPerItem * req.count);
  }
  const rewardGems =
    primaryLevel >= 11
      ? 5
      : primaryLevel >= 9
        ? 3
        : requirements.length >= 3 || primaryLevel >= 7
          ? 2
          : requirements.length > 1 || primaryLevel >= 5 || requirements[0].count > 1
            ? 1
            : 0;
  const rewardStars =
    primaryLevel >= 11
      ? 6
      : primaryLevel >= 9
        ? 5
        : requirements.length >= 3 || primaryLevel >= 7
          ? 4
          : primaryLevel >= 6 || (requirements.length > 1 && primaryLevel >= 5)
            ? 3
            : requirements.length > 1 || primaryLevel >= 4 || requirements[0].count > 1
              ? 2
              : 1;

  const citizenId = CITIZEN_BY_CAT[primaryCat];
  const citizen = CITIZENS[citizenId];
  const greeting = citizen.greetings[randomInt(0, citizen.greetings.length - 1)];

  let id = createUid('ord');
  while (existingIds.includes(id)) {
    id = createUid('ord');
  }

  return {
    id,
    citizenId,
    greeting,
    requirements,
    rewardCoins,
    rewardXp,
    rewardGems,
    rewardStars,
  };
}

export function createInitialState(): SaveState {
  const board: (BoardItem | null)[] = Array(BOARD_SIZE).fill(null);

  // 7x9 grid (rows 0..8, cols 0..6, total 63 cells)
  // Row 0–1: Authentic Merge Away! dusty cobwebbed upper wall framing the workshop
  board[0] = createItem('bakery', 2, true);
  board[1] = createItem('bakery', 3, true);
  board[2] = createItem('coffee', 1, true);
  board[3] = createItem('picnic', 1, true);
  board[4] = createItem('garden', 2, true);
  board[5] = createItem('garden', 1, true);
  board[6] = createItem('bakery', 4, true);
  board[7] = createItem('bakery', 2, true);
  board[13] = createItem('garden', 3, true);

  // Row 3–4: Clean open center — single starter Bakery generator + ready merge pair!
  board[23] = createItem('bakery', 1, false);
  board[24] = createItem('bakery', 1, false);
  board[30] = createGenerator('gen_bakery', false); // Only 1 active starter generator!
  board[32] = createGenPart('garden', 1, false);    // Open part Lv 1 for Garden
  board[33] = createGenPart('garden', 1, true);     // Cobwebbed twin Lv 1 — merge during tutorial!
  board[39] = createGenerator('gen_garden', true);  // Dusty locked Garden generator (unlocks at Lv 3!)

  // Row 6–8: Progressive cobwebbed frontier with blueprint previews
  board[42] = createBonus('xp', 1);
  board[44] = createItem('bakery', 4, true);
  board[46] = createItem('bakery', 3, true);
  board[48] = createItem('garden', 2, true);
  board[50] = createGenPart('tools', 1, true);      // Lv 5 blueprint fragment
  board[52] = createGenPart('coffee', 1, true);     // Lv 7 blueprint fragment
  board[54] = createGenPart('football', 1, true);   // Lv 9 blueprint fragment
  board[56] = createGenPart('marine', 1, true);     // Lv 25 blueprint fragment
  board[57] = createGenPart('tech', 1, true);       // Lv 11 blueprint fragment
  board[58] = createGenPart('potions', 1, true);    // Lv 27 blueprint fragment
  board[59] = createGenPart('dolls', 1, true);      // Lv 13 blueprint fragment
  board[60] = createGenPart('astronomy', 1, true);  // Lv 29 blueprint fragment
  board[61] = createGenPart('penguins', 1, true);   // Lv 15 blueprint fragment
  board[62] = createGenPart('jewelry', 1, true);    // Lv 31 blueprint fragment

  // Authentic Level 1 starting orders using only the unlocked Bakery generator!
  const orders: Order[] = [
    {
      id: createUid('ord'),
      citizenId: 'baker',
      greeting: 'Допоможеш до ранкової вітрини?',
      requirements: [{ chainId: 'bakery', level: 2, count: 1 }],
      rewardCoins: 12,
      rewardXp: 12,
      rewardGems: 0,
      rewardStars: 1,
    },
    {
      id: createUid('ord'),
      citizenId: 'baker',
      greeting: 'Спечи щось тепленьке до кави!',
      requirements: [{ chainId: 'bakery', level: 3, count: 1 }],
      rewardCoins: 20,
      rewardXp: 18,
      rewardGems: 0,
      rewardStars: 1,
    },
    {
      id: createUid('ord'),
      citizenId: 'baker',
      greeting: 'Пахне святом на всю вулицю!',
      requirements: [{ chainId: 'bakery', level: 4, count: 1 }],
      rewardCoins: 32,
      rewardXp: 26,
      rewardGems: 1,
      rewardStars: 1,
    },
    {
      id: createUid('ord'),
      citizenId: 'baker',
      greeting: 'Час відкривати справжню пекарню!',
      requirements: [{ chainId: 'bakery', level: 5, count: 1 }],
      rewardCoins: 48,
      rewardXp: 38,
      rewardGems: 1,
      rewardStars: 2,
    },
  ];

  const discovered = [
    'bakery:1',
    'xp:1',
  ];

  return {
    version: 5,
    board,
    storage: Array(6).fill(null),
    storageCapacity: 6,
    parcels: [
      createParcel('Подарунок новачка', { kind: 'bonus', chainId: 'energy', level: 2 }),
    ],
    orders,
    coins: 15,
    gems: 8,
    stars: 0,
    energy: 70,
    maxEnergy: MAX_ENERGY,
    lastEnergyAt: Date.now(),
    xp: 0,
    level: 1,
    discovered,
    claimedDiscoveries: [],
    claimedStickers: [],
    townTasks: INITIAL_TOWN_TASKS.map((t) => ({ ...t })),
    completedOrdersCount: 0,
    totalMergesCount: 0,
    totalSpawnsCount: 0,
    totalEnergySpent: 0,
    unlockedWebsCount: 0,
    dailyDate: getTodayKey(),
    dailyQuests: createDailyQuests(),
    dailyFreeEnergyClaimed: false,
    dice: 1,
    rollPosition: 0,
    rollLaps: 0,
    seasonPoints: 0,
    claimedSeasonTiers: [],
    selectedBackdrop: 'workshop',
    unlockedBackdrops: ['workshop'],
    energyBoost: 1,
    loginStreakDay: 0,
    lastLoginClaimDate: '',
    piggyProgress: 0,
    lastWheelSpinDate: '',
    orderStreak: 0,
    lastOrderCompletedAt: 0,
    starChestProgress: 0,
    infiniteEnergyUntil: 0,
    tutorialStep: 0,
    muted: false,
  };
}

export function findNearestEmptyCell(board: (BoardItem | null)[], originIdx: number): number {
  const ox = originIdx % BOARD_COLS;
  const oy = Math.floor(originIdx / BOARD_COLS);
  let bestIdx = -1;
  let bestDist = Infinity;

  for (let i = 0; i < board.length; i += 1) {
    if (board[i] !== null) continue;
    const x = i % BOARD_COLS;
    const y = Math.floor(i / BOARD_COLS);
    const dist = Math.abs(x - ox) + Math.abs(y - oy) + Math.hypot(x - ox, y - oy) * 0.1;
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

export function getBoardItemCounts(board: (BoardItem | null)[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const cell of board) {
    if (!cell || cell.kind !== 'item' || cell.locked || cell.isBubble) continue;
    const key = discoveryKey(cell.chainId, cell.level);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

export function canFulfillOrder(order: Order, counts: Map<string, number>): boolean {
  return order.requirements.every(
    (req) => (counts.get(discoveryKey(req.chainId, req.level)) ?? 0) >= req.count
  );
}

export function getNeededItemKeys(orders: Order[], board: (BoardItem | null)[]): Set<string> {
  const counts = getBoardItemCounts(board);
  const needed = new Set<string>();
  for (const order of orders) {
    for (const req of order.requirements) {
      const k = discoveryKey(req.chainId, req.level);
      if ((counts.get(k) ?? 0) > 0) {
        needed.add(k);
      }
    }
  }
  return needed;
}

export function getNeededGeneratorChains(
  orders: Order[],
  board: (BoardItem | null)[]
): Set<ItemCategory> {
  const counts = getBoardItemCounts(board);
  const chains = new Set<ItemCategory>();
  for (const order of orders) {
    for (const req of order.requirements) {
      const k = discoveryKey(req.chainId, req.level);
      if ((counts.get(k) ?? 0) < req.count) {
        chains.add(req.chainId);
      }
    }
  }
  return chains;
}

export function getGeneratorIdForItem(item: BoardItem): GeneratorId | null {
  if (item.kind !== 'generator') return null;
  const id = `gen_${item.chainId}` as GeneratorId;
  return id in GENERATORS ? id : null;
}

export function applyOfflineRegen(state: SaveState, now = Date.now()): SaveState {
  let energy = state.energy;
  let lastEnergyAt = state.lastEnergyAt;

  if (energy < state.maxEnergy) {
    const elapsed = Math.max(0, now - lastEnergyAt);
    const gained = Math.floor(elapsed / ENERGY_RECHARGE_MS);
    if (gained > 0) {
      energy = Math.min(state.maxEnergy, energy + gained);
      lastEnergyAt =
        energy >= state.maxEnergy ? now : lastEnergyAt + gained * ENERGY_RECHARGE_MS;
    }
  } else {
    lastEnergyAt = now;
  }

  let boardChanged = false;
  const board = state.board.map((cell) => {
    if (!cell) return cell;
    // Pop expired bubbles into a bonus coin automatically!
    if (cell.isBubble && cell.bubbleExpiresAt && now >= cell.bubbleExpiresAt) {
      boardChanged = true;
      return {
        id: createUid('bon'),
        kind: 'bonus' as const,
        chainId: 'coin' as const,
        level: Math.min(3, Math.max(1, Math.floor(cell.level / 2))),
        anim: 'spawn' as const,
      };
    }

    if (cell.kind !== 'generator' || cell.locked) return cell;
    const genId = getGeneratorIdForItem(cell);
    if (!genId) return cell;
    const def = GENERATORS[genId];
    const stats = getGeneratorStats(def, cell.level);
    let charges = cell.charges ?? stats.maxCharges;
    let rechargeAt = cell.rechargeAt ?? null;

    // Seamless upgrade for older saves that stored the old 8–9 charge cap
    if (cell.maxCharges !== undefined && cell.maxCharges < stats.maxCharges && charges > 0) {
      charges = stats.maxCharges;
      rechargeAt = null;
    }

    if (charges <= 0) {
      if (rechargeAt === null) {
        rechargeAt = now + stats.rechargeMs;
      } else if (now >= rechargeAt) {
        // Cooldown finished — restore full burst of 30–40 items at once!
        charges = stats.maxCharges;
        rechargeAt = null;
      }
    } else if (rechargeAt !== null) {
      // Never run a partial-charge cooldown timer while items remain
      rechargeAt = null;
    }

    if (charges !== cell.charges || rechargeAt !== cell.rechargeAt || cell.maxCharges !== stats.maxCharges) {
      boardChanged = true;
      return { ...cell, charges, maxCharges: stats.maxCharges, rechargeAt };
    }
    return cell;
  });

  // Check if daily calendar day rolled over
  const today = getTodayKey(new Date(now));
  const dailyReset = state.dailyDate !== today;

  if (
    !boardChanged &&
    !dailyReset &&
    energy === state.energy &&
    lastEnergyAt === state.lastEnergyAt
  ) {
    return state;
  }

  return {
    ...state,
    energy,
    lastEnergyAt,
    board,
    ...(dailyReset
      ? {
          dailyDate: today,
          dailyQuests: createDailyQuests(),
          dailyFreeEnergyClaimed: false,
        }
      : {}),
  };
}

export function loadSavedState(): SaveState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SaveState;
    if (!parsed || !Array.isArray(parsed.board)) {
      return null;
    }

    let board: (BoardItem | null)[] = parsed.board.map((c) =>
      c ? { ...c, anim: undefined, spawnFromIdx: undefined } : null
    );
    let discovered = Array.isArray(parsed.discovered) ? [...parsed.discovered] : [];
    let orders = Array.isArray(parsed.orders) ? [...parsed.orders] : [];

    // Seamless upgrade from v1 (7x7 = 49 cells) to v2 (7x9 = 63 cells)
    if (board.length < BOARD_SIZE) {
      while (board.length < BOARD_SIZE) {
        board.push(null);
      }
    } else if (board.length > BOARD_SIZE) {
      board = board.slice(0, BOARD_SIZE);
    }

    // Safe migration for v3 -> v4 (12 generators + part assembly):
    // Never re-lock or overwrite existing unlocked generators.
    // Only ensure active generators for reached levels exist (or drop unlocked Lv 3 parts for newly reached ones).
    const playerLevel = parsed.level ?? 1;
    let parcels: ParcelItem[] = Array.isArray(parsed.parcels) ? [...parsed.parcels] : [];
    const allGenIds = Object.keys(GENERATORS) as GeneratorId[];
    const allItems = [...board, ...(parsed.storage ?? [])];

    // Ensure starter bakery & garden exist if somehow lost
    for (const starterId of ['gen_bakery', 'gen_garden'] as GeneratorId[]) {
      const def = GENERATORS[starterId];
      const hasIt = allItems.some(
        (c) => c && c.kind === 'generator' && c.chainId === def.chainId
      );
      if (!hasIt) {
        const idx = findNearestEmptyCell(board, 17);
        if (idx !== -1) {
          board[idx] = createGenerator(starterId, false);
        }
      }
    }

    // Unlock any locked generator or genPart whose unlockLevel is already reached
    board = board.map((c) => {
      if (c && c.locked && (c.kind === 'generator' || c.kind === 'genPart')) {
        const gid = `gen_${c.chainId}` as GeneratorId;
        if (gid in GENERATORS && playerLevel >= GENERATORS[gid].unlockLevel) {
          return { ...c, locked: false };
        }
      }
      return c;
    });

    // For newly added generators whose level was already reached in an old save,
    // queue a starter Lv 1 blueprint part if player doesn't have the generator or parts yet!
    const refreshedItems = [...board, ...(parsed.storage ?? [])];
    for (const genId of allGenIds) {
      const def = GENERATORS[genId];
      if (playerLevel < def.unlockLevel) continue;
      if (def.id === 'gen_bakery' || def.id === 'gen_garden') continue;
      const hasGen = refreshedItems.some(
        (c) => c && c.kind === 'generator' && c.chainId === def.chainId
      );
      const hasParts =
        refreshedItems.some(
          (c) => c && c.kind === 'genPart' && c.chainId === def.chainId
        ) || parcels.some((p) => p.item.kind === 'genPart' && p.item.chainId === def.chainId);
      if (!hasGen && !hasParts) {
        parcels.push(
          createParcel(`Деталь: ${def.name}`, {
            kind: 'genPart',
            chainId: def.chainId,
            level: 1,
          })
        );
      }
    }

    // Ensure all orders have rewardStars
    orders = orders.map((o) => ({
      ...o,
      rewardStars: o.rewardStars ?? (o.requirements.length > 1 ? 2 : 1),
    }));

    // Keep 4 orders filled on the taller layout
    const unlockedCats = getUnlockedCategories(board, playerLevel);
    while (orders.length < 4) {
      orders.push(
        generateOrder(
          unlockedCats,
          playerLevel,
          orders.map((o) => o.id),
          parsed.completedOrdersCount ?? 0
        )
      );
    }

    // Upgrade townTasks to Playducky Star-based 2-chapter structure while preserving completed flags
    const savedCompletedMap = new Map(
      (parsed.townTasks ?? []).map((t) => [t.id, t.completed])
    );
    const townTasks = INITIAL_TOWN_TASKS.map((def) => ({
      ...def,
      completed: savedCompletedMap.get(def.id) ?? false,
    }));

    const today = getTodayKey();
    const isSameDay = parsed.dailyDate === today;

    const cleaned: SaveState = {
      ...parsed,
      version: 5,
      board,
      orders,
      discovered,
      parcels,
      stars: typeof parsed.stars === 'number' ? parsed.stars : Math.max(1, (parsed.completedOrdersCount ?? 0)),
      claimedStickers: Array.isArray(parsed.claimedStickers) ? parsed.claimedStickers : [],
      townTasks,
      totalSpawnsCount: parsed.totalSpawnsCount ?? 0,
      totalEnergySpent: parsed.totalEnergySpent ?? 0,
      unlockedWebsCount: parsed.unlockedWebsCount ?? 0,
      dailyDate: today,
      dailyQuests:
        isSameDay && Array.isArray(parsed.dailyQuests) && parsed.dailyQuests.length > 0
          ? parsed.dailyQuests
          : createDailyQuests(),
      dailyFreeEnergyClaimed: isSameDay ? Boolean(parsed.dailyFreeEnergyClaimed) : false,
      dice: typeof parsed.dice === 'number' ? parsed.dice : 3,
      rollPosition: typeof parsed.rollPosition === 'number' ? parsed.rollPosition % 12 : 0,
      rollLaps: typeof parsed.rollLaps === 'number' ? parsed.rollLaps : 0,
      seasonPoints:
        typeof parsed.seasonPoints === 'number'
          ? parsed.seasonPoints
          : (parsed.completedOrdersCount ?? 0) * 5 + Math.floor((parsed.totalMergesCount ?? 0) / 2),
      claimedSeasonTiers: Array.isArray(parsed.claimedSeasonTiers) ? parsed.claimedSeasonTiers : [],
      selectedBackdrop: parsed.selectedBackdrop ?? 'workshop',
      unlockedBackdrops:
        Array.isArray(parsed.unlockedBackdrops) && parsed.unlockedBackdrops.length > 0
          ? parsed.unlockedBackdrops
          : ['workshop'],
      energyBoost: parsed.energyBoost === 2 ? 2 : 1,
      loginStreakDay:
        typeof parsed.loginStreakDay === 'number'
          ? Math.max(0, Math.min(7, parsed.loginStreakDay))
          : 0,
      lastLoginClaimDate:
        typeof parsed.lastLoginClaimDate === 'string' ? parsed.lastLoginClaimDate : '',
      piggyProgress:
        typeof parsed.piggyProgress === 'number'
          ? Math.max(0, parsed.piggyProgress)
          : 3,
      lastWheelSpinDate:
        typeof parsed.lastWheelSpinDate === 'string' ? parsed.lastWheelSpinDate : '',
      orderStreak: typeof parsed.orderStreak === 'number' ? Math.max(0, parsed.orderStreak) : 0,
      lastOrderCompletedAt:
        typeof parsed.lastOrderCompletedAt === 'number' ? parsed.lastOrderCompletedAt : 0,
      starChestProgress:
        typeof parsed.starChestProgress === 'number'
          ? Math.max(0, parsed.starChestProgress)
          : Math.min(8, parsed.stars ?? 0),
      infiniteEnergyUntil:
        typeof parsed.infiniteEnergyUntil === 'number' ? parsed.infiniteEnergyUntil : 0,
      tutorialStep:
        typeof parsed.tutorialStep === 'number'
          ? Math.max(0, Math.min(5, parsed.tutorialStep))
          : (parsed.completedOrdersCount ?? 0) > 0 || (parsed.totalMergesCount ?? 0) >= 3
            ? 5
            : 0,
    };
    return applyOfflineRegen(cleaned);
  } catch {
    return null;
  }
}

export function persistState(state: SaveState): void {
  try {
    const sanitized: SaveState = {
      ...state,
      board: state.board.map((c) => (c ? { ...c, anim: undefined } : null)),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore quota errors
  }
}
