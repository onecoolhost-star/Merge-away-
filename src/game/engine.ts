import {
  BOARD_COLS,
  BOARD_SIZE,
  BUBBLE_DURATION_MS,
  CITIZENS,
  ENERGY_RECHARGE_MS,
  GENERATORS,
  INITIAL_TOWN_TASKS,
  MAX_ENERGY,
  createDailyQuests,
  getItemDef,
  getMaxLevel,
  getTodayKey,
} from './catalog';
import {
  BoardItem,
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

export function createGenerator(id: GeneratorId, locked = false): BoardItem {
  const def = GENERATORS[id];
  return {
    id: createUid('gen'),
    kind: 'generator',
    chainId: def.chainId,
    level: 1,
    locked,
    charges: def.maxCharges,
    maxCharges: def.maxCharges,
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

export function createBonus(chainId: 'coin' | 'energy' | 'xp', level: number): BoardItem {
  return {
    id: createUid('bon'),
    kind: 'bonus',
    chainId,
    level,
  };
}

export function createBubble(
  chainId: ItemCategory,
  level: number,
  now = Date.now()
): BoardItem {
  const gemCost = Math.max(2, Math.min(10, level * 2 - 2));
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
    if (!cell || cell.kind === 'generator' || cell.isBubble) continue;
    if (cell.level >= getMaxLevel(cell.chainId)) continue;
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

export function getUnlockedCategories(board: (BoardItem | null)[], level: number): ItemCategory[] {
  const cats = new Set<ItemCategory>();
  const allGenDefs = Object.values(GENERATORS);
  for (const def of allGenDefs) {
    const unlockedByLevel = level >= def.unlockLevel;
    const unlockedOnBoard = board.some(
      (c) => c && c.kind === 'generator' && c.chainId === def.chainId && !c.locked
    );
    if (unlockedByLevel || unlockedOnBoard) {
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
  // Effective difficulty ramps smoothly with both level and completed orders
  const difficulty = Math.max(1, playerLevel + Math.floor(completedOrdersCount / 6) * 0.35);

  const primaryCat = unlockedCategories[randomInt(0, unlockedCategories.length - 1)];

  let minTier = 2;
  let maxTier = 3;
  let secondChance = 0;
  let secondMaxTier = 2;

  if (difficulty < 2) {
    minTier = 2;
    maxTier = 3;
    secondChance = 0;
  } else if (difficulty < 3) {
    minTier = 2;
    maxTier = 4;
    secondChance = 0.22;
    secondMaxTier = 2;
  } else if (difficulty < 5) {
    minTier = 3;
    maxTier = 5;
    secondChance = 0.42;
    secondMaxTier = 3;
  } else if (difficulty < 7) {
    minTier = 3;
    maxTier = 6;
    secondChance = 0.58;
    secondMaxTier = 4;
  } else {
    minTier = 4;
    maxTier = 7;
    secondChance = 0.72;
    secondMaxTier = 5;
  }

  const primaryLevel = randomInt(minTier, Math.max(minTier, maxTier));
  const requirements: OrderRequirement[] = [
    { chainId: primaryCat, level: primaryLevel, count: 1 },
  ];

  const shouldAddSecond =
    unlockedCategories.length > 1 && Math.random() < secondChance;
  if (shouldAddSecond) {
    const others = unlockedCategories.filter((c) => c !== primaryCat);
    const secondCat = others[randomInt(0, others.length - 1)];
    const secondLevel = randomInt(2, Math.max(2, Math.min(secondMaxTier, primaryLevel)));
    requirements.push({ chainId: secondCat, level: secondLevel, count: 1 });
  }

  // On higher difficulty (level 7+), occasionally add a compact 2-item bonus challenge
  if (
    difficulty >= 7 &&
    requirements.length === 1 &&
    primaryLevel <= 5 &&
    Math.random() < 0.28
  ) {
    requirements[0].count = 2;
  }

  let rewardCoins = 0;
  let rewardXp = 0;
  for (const req of requirements) {
    const item = getItemDef(req.chainId, req.level);
    rewardCoins += Math.round((item.sellValue * 2.1 + req.level * 4) * req.count);
    rewardXp += Math.round((req.level * 6 + 6) * req.count);
  }
  const rewardGems =
    primaryLevel >= 6 ? 2 : requirements.length > 1 || primaryLevel >= 4 || requirements[0].count > 1 ? 1 : 0;
  const rewardStars =
    primaryLevel >= 6 || (requirements.length > 1 && primaryLevel >= 5)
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
  // Row 0: Bonus corners + cozy starter previews
  board[0] = createBonus('coin', 2);
  board[2] = createItem('bakery', 2, true);
  board[4] = createItem('garden', 2, true);
  board[6] = createBonus('energy', 2);

  // Row 1: Ready-to-merge starter pairs for Bakery & Garden
  board[8] = createItem('bakery', 1);
  board[9] = createItem('bakery', 1);
  board[11] = createItem('garden', 1);
  board[12] = createItem('garden', 1);

  // Row 2: Active Level 1 generators with plenty of open space around them!
  board[15] = createGenerator('gen_bakery');
  board[19] = createGenerator('gen_garden');

  // Row 3: Cobwebbed mid-tier milestones to reward early merging
  board[23] = createItem('bakery', 3, true);
  board[25] = createItem('garden', 3, true);

  // Row 6: Bonus XP star + dusty starter glimpses for upcoming Level 2–3 chains
  board[42] = createBonus('xp', 2);
  board[44] = createItem('tools', 1, true);
  board[46] = createItem('coffee', 1, true);
  board[48] = createItem('football', 1, true);

  // Row 7–8: Locked mystery generators unlocking gradually from Level 2 to Level 7!
  board[50] = createGenerator('gen_tools', true);    // Level 2
  board[52] = createGenerator('gen_coffee', true);   // Level 3
  board[54] = createGenerator('gen_football', true); // Level 4
  board[57] = createGenerator('gen_tech', true);     // Level 5
  board[59] = createGenerator('gen_dolls', true);    // Level 6
  board[61] = createGenerator('gen_penguins', true); // Level 7

  // Gentle Level 1 starting orders using only the 2 unlocked generators
  const orders: Order[] = [
    {
      id: createUid('ord'),
      citizenId: 'baker',
      greeting: 'Допоможеш до ранкової вітрини?',
      requirements: [{ chainId: 'bakery', level: 2, count: 1 }],
      rewardCoins: 16,
      rewardXp: 15,
      rewardGems: 0,
      rewardStars: 1,
    },
    {
      id: createUid('ord'),
      citizenId: 'gardener',
      greeting: 'Зберімо щось квітуче для парку.',
      requirements: [{ chainId: 'garden', level: 2, count: 1 }],
      rewardCoins: 16,
      rewardXp: 15,
      rewardGems: 0,
      rewardStars: 1,
    },
    {
      id: createUid('ord'),
      citizenId: 'baker',
      greeting: 'Пахне святом на всю вулицю!',
      requirements: [{ chainId: 'bakery', level: 3, count: 1 }],
      rewardCoins: 24,
      rewardXp: 20,
      rewardGems: 1,
      rewardStars: 1,
    },
    {
      id: createUid('ord'),
      citizenId: 'gardener',
      greeting: 'Гарна квітка — добрий день!',
      requirements: [{ chainId: 'garden', level: 3, count: 1 }],
      rewardCoins: 24,
      rewardXp: 20,
      rewardGems: 1,
      rewardStars: 1,
    },
  ];

  const discovered = [
    'bakery:1',
    'bakery:2',
    'garden:1',
    'garden:2',
    'coin:2',
    'energy:2',
    'xp:2',
  ];

  return {
    version: 3,
    board,
    storage: Array(6).fill(null),
    storageCapacity: 6,
    parcels: [
      createParcel('Подарунок новачка', { kind: 'bonus', chainId: 'energy', level: 2 }),
    ],
    orders,
    coins: 35,
    gems: 12,
    stars: 1,
    energy: MAX_ENERGY,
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
    let charges = cell.charges ?? def.maxCharges;
    let rechargeAt = cell.rechargeAt ?? null;

    if (charges < def.maxCharges && rechargeAt !== null && now >= rechargeAt) {
      const elapsed = now - rechargeAt;
      const restored = 1 + Math.floor(elapsed / def.rechargeMs);
      charges = Math.min(def.maxCharges, charges + restored);
      rechargeAt = charges >= def.maxCharges ? null : now + def.rechargeMs - (elapsed % def.rechargeMs);
    }

    if (charges !== cell.charges || rechargeAt !== cell.rechargeAt) {
      boardChanged = true;
      return { ...cell, charges, rechargeAt };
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

    let board: (BoardItem | null)[] = parsed.board.map((c) => (c ? { ...c, anim: undefined } : null));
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

    // Ensure all 8 generators exist on board (or in storage) respecting gradual unlocks for fresh saves
    // Never re-lock generators that an existing player already unlocked!
    const playerLevel = parsed.level ?? 1;
    const allGenIds = Object.keys(GENERATORS) as GeneratorId[];
    const allItems = [...board, ...(parsed.storage ?? [])];
    for (const genId of allGenIds) {
      const def = GENERATORS[genId];
      const shouldBeLocked = playerLevel < def.unlockLevel;
      const alreadyHas = allItems.some((c) => c && c.kind === 'generator' && c.chainId === def.chainId);
      if (!alreadyHas) {
        const idx = findNearestEmptyCell(board, 52);
        if (idx !== -1) {
          board[idx] = createGenerator(genId, shouldBeLocked);
        }
      }
    }

    // Unlock any locked generator whose unlockLevel has already been reached
    board = board.map((c) => {
      if (c && c.kind === 'generator' && c.locked) {
        const gid = getGeneratorIdForItem(c);
        if (gid && playerLevel >= GENERATORS[gid].unlockLevel) {
          return { ...c, locked: false };
        }
      }
      return c;
    });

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
      version: 3,
      board,
      orders,
      discovered,
      parcels: Array.isArray(parsed.parcels) ? parsed.parcels : [],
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
