import {
  BOARD_COLS,
  BOARD_SIZE,
  CITIZENS,
  ENERGY_RECHARGE_MS,
  GENERATORS,
  INITIAL_TOWN_TASKS,
  MAX_ENERGY,
  getItemDef,
} from './catalog';
import { BoardItem, GeneratorId, ItemCategory, Order, OrderRequirement, SaveState } from './types';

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

export function discoveryKey(chainId: string, level: number): string {
  return `${chainId}:${level}`;
}

export function getUnlockedCategories(board: (BoardItem | null)[], level: number): ItemCategory[] {
  const cats = new Set<ItemCategory>([
    'bakery',
    'garden',
    'tools',
    'football',
    'tech',
    'dolls',
    'penguins',
  ]);
  const hasUnlockedCoffee = board.some(
    (c) => c && c.kind === 'generator' && c.chainId === 'coffee' && !c.locked
  );
  if (hasUnlockedCoffee || level >= 2) {
    cats.add('coffee');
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
  existingIds: string[] = []
): Order {
  const primaryCat = unlockedCategories[randomInt(0, unlockedCategories.length - 1)];
  const maxTier = Math.min(7, 2 + Math.floor((playerLevel + 1) * 0.75));
  const minTier = Math.max(2, maxTier - 2);
  const primaryLevel = randomInt(minTier, Math.max(minTier, Math.min(6, maxTier)));

  const requirements: OrderRequirement[] = [
    { chainId: primaryCat, level: primaryLevel, count: 1 },
  ];

  // Add second item for medium/higher orders
  const shouldAddSecond = playerLevel >= 2 && Math.random() < 0.48 && unlockedCategories.length > 1;
  if (shouldAddSecond) {
    const others = unlockedCategories.filter((c) => c !== primaryCat);
    const secondCat = others[randomInt(0, others.length - 1)];
    const secondLevel = randomInt(2, Math.max(2, Math.min(4, maxTier - 1)));
    requirements.push({ chainId: secondCat, level: secondLevel, count: 1 });
  }

  let rewardCoins = 0;
  let rewardXp = 0;
  for (const req of requirements) {
    const item = getItemDef(req.chainId, req.level);
    rewardCoins += Math.round(item.sellValue * 2.1 + req.level * 4);
    rewardXp += Math.round(req.level * 6 + 6);
  }
  const rewardGems = requirements.length > 1 || primaryLevel >= 5 ? 1 : 0;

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
  };
}

export function createInitialState(): SaveState {
  const board: (BoardItem | null)[] = Array(BOARD_SIZE).fill(null);

  // 7x9 grid (rows 0..8, cols 0..6, total 63 cells)
  // Row 0: Bonus corners + dusty starter previews
  board[0] = createBonus('coin', 2);
  board[2] = createItem('tools', 1);
  board[3] = createItem('tools', 1);
  board[4] = createItem('tools', 2, true);
  board[6] = createBonus('energy', 2);

  // Row 1: Starter bakery & garden ready-to-merge pairs
  board[8] = createItem('bakery', 1);
  board[9] = createItem('bakery', 1);
  board[10] = createItem('bakery', 2, true);
  board[11] = createItem('garden', 1);
  board[12] = createItem('garden', 1);
  board[13] = createItem('garden', 2, true);

  // Row 2: Classic generators
  board[15] = createGenerator('gen_bakery');
  board[17] = createGenerator('gen_garden');
  board[19] = createGenerator('gen_tools');

  // Row 4: New generators — all unlocked right away!
  board[29] = createGenerator('gen_football');
  board[30] = createGenerator('gen_tech');
  board[32] = createGenerator('gen_dolls');
  board[33] = createGenerator('gen_penguins');

  // Row 5: Starter pairs for instant merges with the new 4 chains!
  board[36] = createItem('football', 1);
  board[37] = createItem('football', 1);
  board[38] = createItem('tech', 1);
  board[39] = createItem('tech', 1);
  board[40] = createItem('dolls', 1);
  board[41] = createItem('dolls', 1);

  // Row 6: Penguins starter pair + dusty upgrades
  board[43] = createItem('football', 2, true);
  board[44] = createItem('tech', 2, true);
  board[45] = createItem('penguins', 1);
  board[46] = createItem('penguins', 1);
  board[47] = createItem('penguins', 2, true);
  board[48] = createItem('dolls', 2, true);

  // Row 8: Locked coffee machine (unlocks at Level 2) + bonus xp star
  board[56] = createBonus('xp', 2);
  board[60] = createItem('coffee', 2, true);
  board[61] = createItem('coffee', 1, true);
  board[62] = createGenerator('gen_coffee', true);

  const orders: Order[] = [
    {
      id: createUid('ord'),
      citizenId: 'baker',
      greeting: 'Допоможеш до ранкової вітрини?',
      requirements: [{ chainId: 'bakery', level: 3, count: 1 }],
      rewardCoins: 24,
      rewardXp: 20,
      rewardGems: 1,
    },
    {
      id: createUid('ord'),
      citizenId: 'carpenter',
      greeting: 'Готуємось до матчу на стадіоні!',
      requirements: [{ chainId: 'football', level: 3, count: 1 }],
      rewardCoins: 26,
      rewardXp: 22,
      rewardGems: 0,
    },
    {
      id: createUid('ord'),
      citizenId: 'barista',
      greeting: 'Оновимо комп’ютерний куточок у кав’ярні.',
      requirements: [{ chainId: 'tech', level: 3, count: 1 }],
      rewardCoins: 28,
      rewardXp: 24,
      rewardGems: 0,
    },
    {
      id: createUid('ord'),
      citizenId: 'gardener',
      greeting: 'Збери милого пінгвінчика для вітрини!',
      requirements: [{ chainId: 'penguins', level: 3, count: 1 }],
      rewardCoins: 26,
      rewardXp: 22,
      rewardGems: 1,
    },
  ];

  const discovered = [
    'bakery:1',
    'bakery:2',
    'garden:1',
    'garden:2',
    'tools:1',
    'tools:2',
    'football:1',
    'football:2',
    'tech:1',
    'tech:2',
    'dolls:1',
    'dolls:2',
    'penguins:1',
    'penguins:2',
    'coin:2',
    'energy:2',
    'xp:2',
  ];

  return {
    version: 2,
    board,
    storage: Array(6).fill(null),
    storageCapacity: 6,
    orders,
    coins: 30,
    gems: 8,
    energy: MAX_ENERGY,
    maxEnergy: MAX_ENERGY,
    lastEnergyAt: Date.now(),
    xp: 0,
    level: 1,
    discovered,
    claimedDiscoveries: [],
    townTasks: INITIAL_TOWN_TASKS.map((t) => ({ ...t })),
    completedOrdersCount: 0,
    totalMergesCount: 0,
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
    if (!cell || cell.kind !== 'item' || cell.locked) continue;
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

  const board = state.board.map((cell) => {
    if (!cell || cell.kind !== 'generator' || cell.locked) return cell;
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
      return { ...cell, charges, rechargeAt };
    }
    return cell;
  });

  return {
    ...state,
    energy,
    lastEnergyAt,
    board,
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

    // Ensure the 4 new generators exist on board (or in storage) after migration
    const newGens: GeneratorId[] = ['gen_football', 'gen_tech', 'gen_dolls', 'gen_penguins'];
    const allItems = [...board, ...(parsed.storage ?? [])];
    for (const genId of newGens) {
      const cat = genId.replace('gen_', '') as ItemCategory;
      const alreadyHas = allItems.some((c) => c && c.kind === 'generator' && c.chainId === cat);
      if (!alreadyHas) {
        const idx = findNearestEmptyCell(board, 52);
        if (idx !== -1) {
          board[idx] = createGenerator(genId);
        }
        const starterIdx = findNearestEmptyCell(board, idx !== -1 ? idx : 52);
        if (starterIdx !== -1) {
          board[starterIdx] = createItem(cat, 1);
          const dk = discoveryKey(cat, 1);
          if (!discovered.includes(dk)) discovered.push(dk);
        }
      }
    }

    // Keep 4 orders filled on the taller layout
    const unlockedCats = getUnlockedCategories(board, parsed.level ?? 1);
    while (orders.length < 4) {
      orders.push(generateOrder(unlockedCats, parsed.level ?? 1, orders.map((o) => o.id)));
    }

    const cleaned: SaveState = {
      ...parsed,
      version: 2,
      board,
      orders,
      discovered,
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
