import bakerAvatar from '../assets/images/citizen_baker_1798126562605.jpg';
import baristaAvatar from '../assets/images/citizen_barista_1798126562418.jpg';
import carpenterAvatar from '../assets/images/citizen_carpenter_1798126560740.jpg';
import gardenerAvatar from '../assets/images/citizen_gardener_1798126560542.jpg';
import workshopBackdrop from '../assets/images/workshop_backdrop_1798126563296.jpg';
import meadowBackdrop from '../assets/images/backdrop_meadow_garden_1798138452616.jpg';
import eveningBackdrop from '../assets/images/backdrop_evening_town_1798138451086.jpg';
import winterBackdrop from '../assets/images/backdrop_winter_village_1798138453040.jpg';
import {
  BackdropDef,
  BackdropId,
  ChainDef,
  ChainId,
  CitizenDef,
  DailyQuest,
  GeneratorDef,
  GeneratorId,
  LoginRewardDef,
  RollTileDef,
  SaveState,
  SeasonTierDef,
  StickerDef,
  TownTask,
  WheelSliceDef,
} from './types';

export const BOARD_COLS = 7;
export const BOARD_ROWS = 9;
export const BOARD_SIZE = BOARD_COLS * BOARD_ROWS;

export const MAX_ENERGY = 100;
export const ENERGY_RECHARGE_MS = 75_000; // +1 energy every 75s for a tougher, strategic pacing
export const MAX_STORAGE_CAPACITY = 12;
export const BUBBLE_DURATION_MS = 60_000; // 60s before bubble pops into bonus coin
export const GENERATOR_RECHARGE_GEM_COST = 4;
export const FREE_DAILY_ENERGY = 20;
export const PIGGY_TARGET = 16;
export const WHEEL_EXTRA_SPIN_GEM_COST = 4;
export const ORDER_STREAK_WINDOW_MS = 120_000; // 2 min hot streak window
export const STAR_CHEST_TARGET = 12;
export const MAX_GEN_PART_LEVEL = 3; // Merge 1+1 -> 2, 2+2 -> 3, 3+3 -> full generator!
export const MAX_GENERATOR_LEVEL = 5;
export const INFINITE_ENERGY_DURATION_MS = 120_000; // 2:00 of unlimited generator taps!
export const BOOSTER_CHAIN_IDS = ['boostEnergy', 'boostRecharge', 'boostUpgrade'] as const;
export type BoosterChainId = (typeof BOOSTER_CHAIN_IDS)[number];

export function isBoosterChain(chainId: ChainId): chainId is BoosterChainId {
  return (
    chainId === 'boostEnergy' ||
    chainId === 'boostRecharge' ||
    chainId === 'boostUpgrade'
  );
}

export function pickRandomBoosterChain(): BoosterChainId {
  return BOOSTER_CHAIN_IDS[Math.floor(Math.random() * BOOSTER_CHAIN_IDS.length)];
}

export function getBoosterShortTitle(chainId: BoosterChainId): string {
  if (chainId === 'boostEnergy') return 'Безкінечна енергія';
  if (chainId === 'boostRecharge') return 'Відновлення генераторів';
  return 'Підвищення рівня';
}

export function formatCooldown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function getGeneratorStats(def: GeneratorDef, level = 1) {
  const lv = Math.max(1, Math.min(MAX_GENERATOR_LEVEL, level));
  // Original Merge Away! balance: 30–40 items per burst, then 1–2 min cooldown by type & level
  const chargeBonus = Math.round((lv - 1) * 1.5); // Lv1:+0, Lv2:+2, Lv3:+3, Lv4:+5, Lv5:+6
  return {
    level: lv,
    maxCharges: Math.min(40, def.maxCharges + chargeBonus),
    rechargeMs: Math.max(60_000, Math.min(120_000, Math.round(def.rechargeMs * Math.pow(0.92, lv - 1)))),
    lv2Chance: Math.min(0.4, 0.1 + (lv - 1) * 0.07),
    lv3Chance: lv >= 3 ? Math.min(0.2, (lv - 2) * 0.05) : 0,
    upgradeCoinCost: Math.round(95 * lv + (lv - 1) * (lv - 1) * 85),
    upgradeGemCost: 4 + lv * 3,
  };
}

export interface GeneratorDropEntry {
  chainId: GeneratorDef['chainId'];
  percent: number;
  rarity: 'primary' | 'secondary' | 'rare';
}

export const GENERATOR_DROP_POOLS: Record<
  GeneratorId,
  { secondary: GeneratorDef['chainId']; rare: GeneratorDef['chainId'] }
> = {
  gen_bakery: { secondary: 'coffee', rare: 'picnic' },
  gen_garden: { secondary: 'picnic', rare: 'camping' },
  gen_tools: { secondary: 'camping', rare: 'tech' },
  gen_coffee: { secondary: 'bakery', rare: 'art' },
  gen_football: { secondary: 'picnic', rare: 'music' },
  gen_tech: { secondary: 'music', rare: 'astronomy' },
  gen_dolls: { secondary: 'art', rare: 'jewelry' },
  gen_penguins: { secondary: 'dolls', rare: 'potions' },
  gen_art: { secondary: 'dolls', rare: 'jewelry' },
  gen_music: { secondary: 'tech', rare: 'art' },
  gen_picnic: { secondary: 'bakery', rare: 'garden' },
  gen_camping: { secondary: 'tools', rare: 'marine' },
  gen_marine: { secondary: 'camping', rare: 'jewelry' },
  gen_potions: { secondary: 'garden', rare: 'astronomy' },
  gen_astronomy: { secondary: 'tech', rare: 'potions' },
  gen_jewelry: { secondary: 'dolls', rare: 'marine' },
};

export function getGeneratorDropTable(genId: GeneratorId, genLevel = 1): GeneratorDropEntry[] {
  const def = GENERATORS[genId];
  const pool = GENERATOR_DROP_POOLS[genId];
  const lv = Math.max(1, Math.min(MAX_GENERATOR_LEVEL, genLevel));
  // Higher generator levels subtly increase cross-chain secondary & rare drop odds!
  const secondaryPct = 18 + (lv - 1);
  const rarePct = 6 + (lv - 1);
  const primaryPct = 100 - secondaryPct - rarePct;
  return [
    { chainId: def.chainId, percent: primaryPct, rarity: 'primary' },
    { chainId: pool.secondary, percent: secondaryPct, rarity: 'secondary' },
    { chainId: pool.rare, percent: rarePct, rarity: 'rare' },
  ];
}

export function rollGeneratorDrop(genId: GeneratorId, genLevel = 1): GeneratorDropEntry {
  const table = getGeneratorDropTable(genId, genLevel);
  const roll = Math.random() * 100;
  let acc = 0;
  for (const entry of table) {
    acc += entry.percent;
    if (roll < acc) return entry;
  }
  return table[0];
}

export function getSecondarySourcesForChain(
  chainId: GeneratorDef['chainId']
): { genId: GeneratorId; percent: number; rarity: 'secondary' | 'rare' }[] {
  const results: { genId: GeneratorId; percent: number; rarity: 'secondary' | 'rare' }[] = [];
  for (const genId of Object.keys(GENERATOR_DROP_POOLS) as GeneratorId[]) {
    const pool = GENERATOR_DROP_POOLS[genId];
    if (pool.secondary === chainId) results.push({ genId, percent: 18, rarity: 'secondary' });
    else if (pool.rare === chainId) results.push({ genId, percent: 6, rarity: 'rare' });
  }
  return results;
}

export const CITIZENS: Record<CitizenDef['id'], CitizenDef> = {
  baker: {
    id: 'baker',
    name: 'Оксана',
    role: 'Пекарка',
    avatarUrl: bakerAvatar,
    initials: 'ОП',
    fallbackColor: '#D9822B',
    greetings: [
      'Свіжа випічка завжди тішить!',
      'Допоможеш до ранкової вітрини?',
      'Пахне святом на всю вулицю!',
    ],
  },
  gardener: {
    id: 'gardener',
    name: 'Дід Петро',
    role: 'Садівник',
    avatarUrl: gardenerAvatar,
    initials: 'ДП',
    fallbackColor: '#2E7D5B',
    greetings: [
      'Сад прокидається з сонцем!',
      'Зберімо щось квітуче для парку.',
      'Гарна квітка — добрий день!',
    ],
  },
  carpenter: {
    id: 'carpenter',
    name: 'Марійка',
    role: 'Майстриня',
    avatarUrl: carpenterAvatar,
    initials: 'ММ',
    fallbackColor: '#B86A29',
    greetings: [
      'Час підлатати лавочки в сквері!',
      'Без доброго інструменту ніяк.',
      'Майстерня чекає на твоє вміння!',
    ],
  },
  barista: {
    id: 'barista',
    name: 'Софія',
    role: 'Бариста',
    avatarUrl: baristaAvatar,
    initials: 'СБ',
    fallbackColor: '#3B6F5C',
    greetings: [
      'Завітай на філіжанку тепла!',
      'Сьогодні на каву справжній аншлаг.',
      'Що може бути краще за ароматний лате?',
    ],
  },
};

export const GENERATORS: Record<GeneratorId, GeneratorDef> = {
  gen_bakery: {
    id: 'gen_bakery',
    name: 'Кошик пекаря',
    chainId: 'bakery',
    description: 'Створює борошно й тісто для солодкої випічки.',
    maxCharges: 34,
    rechargeMs: 84_000, // 1:24 -> 1:00 at Lv5
    accent: '#C96F28',
    bgTint: '#FBF0E4',
    unlockLevel: 1,
  },
  gen_garden: {
    id: 'gen_garden',
    name: 'Садовий ящик',
    chainId: 'garden',
    description: 'Дарує насіння та паростки для садових квітів.',
    maxCharges: 34,
    rechargeMs: 86_000, // 1:26 -> 1:02 at Lv5
    accent: '#2B8259',
    bgTint: '#E9F5EE',
    unlockLevel: 3,
  },
  gen_tools: {
    id: 'gen_tools',
    name: 'Скринька майстра',
    chainId: 'tools',
    description: 'Видає цвяхи та шурупи для ремонту містечка.',
    maxCharges: 34,
    rechargeMs: 88_000, // 1:28 -> 1:03 at Lv5
    accent: '#4C6482',
    bgTint: '#EBF0F6',
    unlockLevel: 5,
  },
  gen_coffee: {
    id: 'gen_coffee',
    name: 'Кавоварка',
    chainId: 'coffee',
    description: 'Зерна та еспресо для затишної кав’ярні.',
    maxCharges: 32,
    rechargeMs: 92_000, // 1:32 -> 1:06 at Lv5
    accent: '#7A4B32',
    bgTint: '#F4EBE5',
    unlockLevel: 7,
  },
  gen_football: {
    id: 'gen_football',
    name: 'Спортивна сумка',
    chainId: 'football',
    description: 'Видає футбольне екіпірування та кубки.',
    maxCharges: 32,
    rechargeMs: 94_000, // 1:34 -> 1:07 at Lv5
    accent: '#1E7E4E',
    bgTint: '#E6F5EC',
    unlockLevel: 9,
  },
  gen_tech: {
    id: 'gen_tech',
    name: 'Коробка гаджетів',
    chainId: 'tech',
    description: 'Збирає аксесуари та комп’ютерну техніку.',
    maxCharges: 32,
    rechargeMs: 96_000, // 1:36 -> 1:09 at Lv5
    accent: '#2D6BA3',
    bgTint: '#E8F2FA',
    unlockLevel: 11,
  },
  gen_dolls: {
    id: 'gen_dolls',
    name: 'Скриня іграшок',
    chainId: 'dolls',
    description: 'Створює милі дитячі ляльки та аксесуари.',
    maxCharges: 32,
    rechargeMs: 98_000, // 1:38 -> 1:10 at Lv5
    accent: '#C4537A',
    bgTint: '#FBEBF1',
    unlockLevel: 13,
  },
  gen_penguins: {
    id: 'gen_penguins',
    name: 'Крижана брила',
    chainId: 'penguins',
    description: 'Приховує крижинки, яйця та веселих пінгвінів.',
    maxCharges: 32,
    rechargeMs: 100_000, // 1:40 -> 1:12 at Lv5
    accent: '#2A7B9B',
    bgTint: '#E6F4F9',
    unlockLevel: 15,
  },
  gen_art: {
    id: 'gen_art',
    name: 'Мольберт художника',
    chainId: 'art',
    description: 'Дарує олівці, фарби та полотна для шедеврів.',
    maxCharges: 31,
    rechargeMs: 104_000, // 1:44 -> 1:15 at Lv5
    accent: '#9D4EDD',
    bgTint: '#F5ECFC',
    unlockLevel: 17,
  },
  gen_music: {
    id: 'gen_music',
    name: 'Музична скринька',
    chainId: 'music',
    description: 'Створює ноти та дзвінкі інструменти для свята.',
    maxCharges: 31,
    rechargeMs: 106_000, // 1:46 -> 1:16 at Lv5
    accent: '#E05A47',
    bgTint: '#FDF0ED',
    unlockLevel: 19,
  },
  gen_picnic: {
    id: 'gen_picnic',
    name: 'Кошик для пікніка',
    chainId: 'picnic',
    description: 'Спокусливі ягоди та соковиті фрукти для всієї родини.',
    maxCharges: 31,
    rechargeMs: 108_000, // 1:48 -> 1:17 at Lv5
    accent: '#E87B1E',
    bgTint: '#FFF3E6',
    unlockLevel: 21,
  },
  gen_camping: {
    id: 'gen_camping',
    name: 'Рюкзак туриста',
    chainId: 'camping',
    description: 'Спорядження для пригод, походів і мандрівок.',
    maxCharges: 31,
    rechargeMs: 110_000, // 1:50 -> 1:19 at Lv5
    accent: '#2E7D6B',
    bgTint: '#E8F5F1',
    unlockLevel: 23,
  },
  gen_marine: {
    id: 'gen_marine',
    name: 'Скриня моряка',
    chainId: 'marine',
    description: 'Хвилі приносять мушлі, перлини та морські реліквії.',
    maxCharges: 30,
    rechargeMs: 114_000, // 1:54 -> 1:22 at Lv5
    accent: '#2563EB',
    bgTint: '#EAF2FF',
    unlockLevel: 25,
  },
  gen_potions: {
    id: 'gen_potions',
    name: 'Котел алхіміка',
    chainId: 'potions',
    description: 'Варить трави, зілля та сяючі еліксири мани.',
    maxCharges: 30,
    rechargeMs: 116_000, // 1:56 -> 1:23 at Lv5
    accent: '#65A30D',
    bgTint: '#F2FCE2',
    unlockLevel: 27,
  },
  gen_astronomy: {
    id: 'gen_astronomy',
    name: 'Зоряний телескоп',
    chainId: 'astronomy',
    description: 'Відкриває зоряний пил, сузір’я, планети та галактики.',
    maxCharges: 30,
    rechargeMs: 118_000, // 1:58 -> 1:25 at Lv5
    accent: '#4F46E5',
    bgTint: '#EEF0FF',
    unlockLevel: 29,
  },
  gen_jewelry: {
    id: 'gen_jewelry',
    name: 'Ювелірна скринька',
    chainId: 'jewelry',
    description: 'Дарує самоцвіти, персні та королівські прикраси.',
    maxCharges: 30,
    rechargeMs: 120_000, // 2:00 -> 1:26 at Lv5
    accent: '#C026D3',
    bgTint: '#FDF0FF',
    unlockLevel: 31,
  },
};

export const CHAINS: Record<ChainId, ChainDef> = {
  bakery: {
    id: 'bakery',
    title: 'Солодощі та випічка',
    kind: 'item',
    accent: '#C96F28',
    bgTint: '#FBF0E4',
    items: [
      { level: 1, name: 'Мішечок борошна', sellValue: 1 },
      { level: 2, name: 'Тісто', sellValue: 2 },
      { level: 3, name: 'Тепла булочка', sellValue: 4 },
      { level: 4, name: 'Круасан', sellValue: 8 },
      { level: 5, name: 'Пончик у глазурі', sellValue: 15 },
      { level: 6, name: 'Ягідний кекс', sellValue: 28 },
      { level: 7, name: 'Кремове тістечко', sellValue: 50 },
      { level: 8, name: 'Святковий торт', sellValue: 95 },
      { level: 9, name: 'Карамельний еклер', sellValue: 170 },
      { level: 10, name: 'Торт «Наполеон»', sellValue: 310 },
      { level: 11, name: 'Вежа з макаронів', sellValue: 560 },
      { level: 12, name: 'Королівський торт', sellValue: 1050 },
    ],
  },
  garden: {
    id: 'garden',
    title: 'Квіти та сад',
    kind: 'item',
    accent: '#2B8259',
    bgTint: '#E9F5EE',
    items: [
      { level: 1, name: 'Насіння', sellValue: 1 },
      { level: 2, name: 'Паросток', sellValue: 2 },
      { level: 3, name: 'Бутон', sellValue: 4 },
      { level: 4, name: 'Ромашка', sellValue: 8 },
      { level: 5, name: 'Тюльпан', sellValue: 15 },
      { level: 6, name: 'Соняшник', sellValue: 28 },
      { level: 7, name: 'Святковий букет', sellValue: 50 },
      { level: 8, name: 'Королівська орхідея', sellValue: 95 },
      { level: 9, name: 'Квітучий кущ', sellValue: 170 },
      { level: 10, name: 'Садовий бонсай', sellValue: 310 },
      { level: 11, name: 'Зелена альтанка', sellValue: 560 },
      { level: 12, name: 'Дерево життя', sellValue: 1050 },
    ],
  },
  tools: {
    id: 'tools',
    title: 'Інструменти',
    kind: 'item',
    accent: '#4C6482',
    bgTint: '#EBF0F6',
    items: [
      { level: 1, name: 'Цвях', sellValue: 1 },
      { level: 2, name: 'Шуруп', sellValue: 2 },
      { level: 3, name: 'Викрутка', sellValue: 4 },
      { level: 4, name: 'Молоток', sellValue: 8 },
      { level: 5, name: 'Гайковий ключ', sellValue: 15 },
      { level: 6, name: 'Пила', sellValue: 28 },
      { level: 7, name: 'Електродриль', sellValue: 50 },
      { level: 8, name: 'Набір майстра', sellValue: 95 },
      { level: 9, name: 'Болгарка', sellValue: 170 },
      { level: 10, name: 'Циркулярна пила', sellValue: 310 },
      { level: 11, name: 'Верстак майстра', sellValue: 560 },
      { level: 12, name: 'Золотий кейс майстра', sellValue: 1050 },
    ],
  },
  coffee: {
    id: 'coffee',
    title: 'Кава та напої',
    kind: 'item',
    accent: '#7A4B32',
    bgTint: '#F4EBE5',
    items: [
      { level: 1, name: 'Кавове зерно', sellValue: 1 },
      { level: 2, name: 'Еспресо', sellValue: 3 },
      { level: 3, name: 'Капучино', sellValue: 6 },
      { level: 4, name: 'Лате з візерунком', sellValue: 11 },
      { level: 5, name: 'Полуничний смузі', sellValue: 20 },
      { level: 6, name: 'Цитрусовий лимонад', sellValue: 36 },
      { level: 7, name: 'Гаряче какао', sellValue: 65 },
      { level: 8, name: 'Ягідний коктейль', sellValue: 120 },
      { level: 9, name: 'Айс-лате', sellValue: 215 },
      { level: 10, name: 'Кавовий сервіз', sellValue: 390 },
      { level: 11, name: 'Френч-прес', sellValue: 700 },
      { level: 12, name: 'Кавомашина гранд', sellValue: 1280 },
    ],
  },
  football: {
    id: 'football',
    title: 'Футбол',
    kind: 'item',
    accent: '#1E7E4E',
    bgTint: '#E6F5EC',
    items: [
      { level: 1, name: 'Гетри', sellValue: 1 },
      { level: 2, name: 'Щитки', sellValue: 2 },
      { level: 3, name: 'Бутси', sellValue: 4 },
      { level: 4, name: 'Футбольна форма', sellValue: 8 },
      { level: 5, name: 'Свисток судді', sellValue: 15 },
      { level: 6, name: 'Футбольний м’яч', sellValue: 28 },
      { level: 7, name: 'Футбольні ворота', sellValue: 50 },
      { level: 8, name: 'Золотий кубок', sellValue: 100 },
      { level: 9, name: 'Рукавички воротаря', sellValue: 185 },
      { level: 10, name: 'Капітанська пов’язка', sellValue: 340 },
      { level: 11, name: 'Золота бутса', sellValue: 610 },
      { level: 12, name: 'Кубок чемпіонів', sellValue: 1120 },
    ],
  },
  tech: {
    id: 'tech',
    title: 'Комп’ютерна техніка',
    kind: 'item',
    accent: '#2D6BA3',
    bgTint: '#E8F2FA',
    items: [
      { level: 1, name: 'USB-флешка', sellValue: 1 },
      { level: 2, name: 'Комп’ютерна миша', sellValue: 2 },
      { level: 3, name: 'Клавіатура', sellValue: 5 },
      { level: 4, name: 'Навушники', sellValue: 9 },
      { level: 5, name: 'Монітор', sellValue: 17 },
      { level: 6, name: 'Планшет', sellValue: 30 },
      { level: 7, name: 'Ноутбук', sellValue: 56 },
      { level: 8, name: 'Ігровий комп’ютер', sellValue: 110 },
      { level: 9, name: 'Розумний годинник', sellValue: 200 },
      { level: 10, name: 'Квадрокоптер', sellValue: 365 },
      { level: 11, name: 'VR-шолом', sellValue: 660 },
      { level: 12, name: 'Квантовий сервер', sellValue: 1200 },
    ],
  },
  dolls: {
    id: 'dolls',
    title: 'Дитячі ляльки',
    kind: 'item',
    accent: '#C4537A',
    bgTint: '#FBEBF1',
    items: [
      { level: 1, name: 'Клубок пряжі', sellValue: 1 },
      { level: 2, name: 'Тряпчана лялька', sellValue: 2 },
      { level: 3, name: 'Плюшевий зайчик', sellValue: 4 },
      { level: 4, name: 'Лялька з бантиком', sellValue: 8 },
      { level: 5, name: 'Лялька-принцеса', sellValue: 16 },
      { level: 6, name: 'Лялькова коляска', sellValue: 29 },
      { level: 7, name: 'Ляльковий будиночок', sellValue: 54 },
      { level: 8, name: 'Театр ляльок', sellValue: 105 },
      { level: 9, name: 'Чарівна карусель', sellValue: 195 },
      { level: 10, name: 'Казковий замок', sellValue: 350 },
      { level: 11, name: 'Королівська карета', sellValue: 640 },
      { level: 12, name: 'Палац ляльок', sellValue: 1160 },
    ],
  },
  penguins: {
    id: 'penguins',
    title: 'Пінгвіни',
    kind: 'item',
    accent: '#2A7B9B',
    bgTint: '#E6F4F9',
    items: [
      { level: 1, name: 'Крижинка', sellValue: 1 },
      { level: 2, name: 'Яйце пінгвіна', sellValue: 2 },
      { level: 3, name: 'Пташеня пінгвіна', sellValue: 5 },
      { level: 4, name: 'Пінгвін у шарфику', sellValue: 9 },
      { level: 5, name: 'Пінгвін на санчатах', sellValue: 17 },
      { level: 6, name: 'Пінгвін-капітан', sellValue: 30 },
      { level: 7, name: 'Королівський пінгвін', sellValue: 55 },
      { level: 8, name: 'Сім’я пінгвінів', sellValue: 110 },
      { level: 9, name: 'Затишне іглу', sellValue: 200 },
      { level: 10, name: 'Крижаний човен', sellValue: 365 },
      { level: 11, name: 'Льодовий палац', sellValue: 660 },
      { level: 12, name: 'Полярна імперія', sellValue: 1200 },
    ],
  },
  art: {
    id: 'art',
    title: 'Мистецтво та творчість',
    kind: 'item',
    accent: '#9D4EDD',
    bgTint: '#F5ECFC',
    items: [
      { level: 1, name: 'Олівець', sellValue: 1 },
      { level: 2, name: 'Пензлик', sellValue: 2 },
      { level: 3, name: 'Акварель', sellValue: 5 },
      { level: 4, name: 'Ескіз', sellValue: 9 },
      { level: 5, name: 'Палітра', sellValue: 17 },
      { level: 6, name: 'Картина', sellValue: 32 },
      { level: 7, name: 'Статуетка', sellValue: 58 },
      { level: 8, name: 'Шедевр', sellValue: 115 },
    ],
  },
  music: {
    id: 'music',
    title: 'Музика та свято',
    kind: 'item',
    accent: '#E05A47',
    bgTint: '#FDF0ED',
    items: [
      { level: 1, name: 'Нота', sellValue: 1 },
      { level: 2, name: 'Маракас', sellValue: 3 },
      { level: 3, name: 'Тамбурин', sellValue: 5 },
      { level: 4, name: 'Флейта', sellValue: 10 },
      { level: 5, name: 'Гітара', sellValue: 18 },
      { level: 6, name: 'Скрипка', sellValue: 34 },
      { level: 7, name: 'Барабан', sellValue: 62 },
      { level: 8, name: 'Золотий саксофон', sellValue: 120 },
    ],
  },
  picnic: {
    id: 'picnic',
    title: 'Свіжі фрукти',
    kind: 'item',
    accent: '#E87B1E',
    bgTint: '#FFF3E6',
    items: [
      { level: 1, name: 'Ягідка', sellValue: 1 },
      { level: 2, name: 'Вишенька', sellValue: 3 },
      { level: 3, name: 'Яблуко', sellValue: 5 },
      { level: 4, name: 'Апельсин', sellValue: 10 },
      { level: 5, name: 'Полуниця', sellValue: 19 },
      { level: 6, name: 'Виноград', sellValue: 35 },
      { level: 7, name: 'Ананас', sellValue: 64 },
      { level: 8, name: 'Фруктовий кошик', sellValue: 125 },
    ],
  },
  camping: {
    id: 'camping',
    title: 'Походи та природа',
    kind: 'item',
    accent: '#2E7D6B',
    bgTint: '#E8F5F1',
    items: [
      { level: 1, name: 'Сірники', sellValue: 1 },
      { level: 2, name: 'Компас', sellValue: 3 },
      { level: 3, name: 'Ліхтарик', sellValue: 6 },
      { level: 4, name: 'Термос', sellValue: 11 },
      { level: 5, name: 'Вогнище', sellValue: 20 },
      { level: 6, name: 'Намет', sellValue: 36 },
      { level: 7, name: 'Мапа скарбів', sellValue: 66 },
      { level: 8, name: 'Зірка мандрівника', sellValue: 130 },
    ],
  },
  marine: {
    id: 'marine',
    title: 'Морські скарби',
    kind: 'item',
    accent: '#2563EB',
    bgTint: '#EAF2FF',
    items: [
      { level: 1, name: 'Мушля', sellValue: 1 },
      { level: 2, name: 'Морська зірка', sellValue: 3 },
      { level: 3, name: 'Корал', sellValue: 6 },
      { level: 4, name: 'Перлина', sellValue: 12 },
      { level: 5, name: 'Пляшка з картою', sellValue: 22 },
      { level: 6, name: 'Якір', sellValue: 40 },
      { level: 7, name: 'Штурвал', sellValue: 72 },
      { level: 8, name: 'Скарб Нептуна', sellValue: 140 },
    ],
  },
  potions: {
    id: 'potions',
    title: 'Алхімія та зілля',
    kind: 'item',
    accent: '#65A30D',
    bgTint: '#F2FCE2',
    items: [
      { level: 1, name: 'Чарівна травинка', sellValue: 1 },
      { level: 2, name: 'Колба з росою', sellValue: 3 },
      { level: 3, name: 'Маленьке зілля', sellValue: 6 },
      { level: 4, name: 'Світлячок у банці', sellValue: 12 },
      { level: 5, name: 'Книга заклять', sellValue: 24 },
      { level: 6, name: 'Кристал мани', sellValue: 42 },
      { level: 7, name: 'Чарівний еліксир', sellValue: 76 },
      { level: 8, name: 'Філософський камінь', sellValue: 148 },
    ],
  },
  astronomy: {
    id: 'astronomy',
    title: 'Космос і зорі',
    kind: 'item',
    accent: '#4F46E5',
    bgTint: '#EEF0FF',
    items: [
      { level: 1, name: 'Зоряний пил', sellValue: 1 },
      { level: 2, name: 'Метеорит', sellValue: 3 },
      { level: 3, name: 'Сузір’я', sellValue: 7 },
      { level: 4, name: 'Серп місяця', sellValue: 13 },
      { level: 5, name: 'Планета з кільцем', sellValue: 25 },
      { level: 6, name: 'Космічна ракета', sellValue: 45 },
      { level: 7, name: 'Обсерваторія', sellValue: 82 },
      { level: 8, name: 'Галактична сфера', sellValue: 158 },
    ],
  },
  jewelry: {
    id: 'jewelry',
    title: 'Ювелірна майстерня',
    kind: 'item',
    accent: '#C026D3',
    bgTint: '#FDF0FF',
    items: [
      { level: 1, name: 'Самоцвіт', sellValue: 1 },
      { level: 2, name: 'Брошка', sellValue: 4 },
      { level: 3, name: 'Срібна каблучка', sellValue: 7 },
      { level: 4, name: 'Сережки', sellValue: 14 },
      { level: 5, name: 'Аметистовий кулон', sellValue: 26 },
      { level: 6, name: 'Діадема', sellValue: 48 },
      { level: 7, name: 'Золоте кольє', sellValue: 86 },
      { level: 8, name: 'Королівська корона', sellValue: 170 },
    ],
  },
  coin: {
    id: 'coin',
    title: 'Монети',
    kind: 'bonus',
    accent: '#D9822B',
    bgTint: '#FDF5E1',
    items: [
      { level: 1, name: 'Мідячок', sellValue: 1, collectValue: 1 },
      { level: 2, name: 'Монетка', sellValue: 5, collectValue: 5 },
      { level: 3, name: 'Жменя монет', sellValue: 15, collectValue: 15 },
      { level: 4, name: 'Стосик золота', sellValue: 45, collectValue: 45 },
      { level: 5, name: 'Скринька монет', sellValue: 120, collectValue: 120 },
    ],
  },
  energy: {
    id: 'energy',
    title: 'Енергія',
    kind: 'bonus',
    accent: '#E09F1F',
    bgTint: '#FFF7DB',
    items: [
      { level: 1, name: 'Іскра сили', sellValue: 2, collectValue: 5 },
      { level: 2, name: 'Заряд бадьорості', sellValue: 5, collectValue: 15 },
      { level: 3, name: 'Батарея енергії', sellValue: 12, collectValue: 40 },
      { level: 4, name: 'Сонячна сфера', sellValue: 25, collectValue: 100 },
    ],
  },
  xp: {
    id: 'xp',
    title: 'Досвід',
    kind: 'bonus',
    accent: '#2C7BB6',
    bgTint: '#E9F3FB',
    items: [
      { level: 1, name: 'Маленька зірка', sellValue: 2, collectValue: 5 },
      { level: 2, name: 'Блакитна зірка', sellValue: 5, collectValue: 15 },
      { level: 3, name: 'Зоряний сувій', sellValue: 12, collectValue: 40 },
      { level: 4, name: 'Медаль майстра', sellValue: 25, collectValue: 100 },
    ],
  },
  boostEnergy: {
    id: 'boostEnergy',
    title: 'Безкінечна енергія',
    kind: 'bonus',
    accent: '#0891B2',
    bgTint: '#E0F7FA',
    items: [
      { level: 1, name: 'Іскра енергії (Ч.1/3)', sellValue: 4 },
      { level: 2, name: 'Промінь енергії (Ч.2/3)', sellValue: 10 },
      { level: 3, name: 'Сфера енергії (Ч.3/3)', sellValue: 22 },
      { level: 4, name: 'Картка безкінечної енергії', sellValue: 50, collectValue: 120 },
    ],
  },
  boostRecharge: {
    id: 'boostRecharge',
    title: 'Відновлення генераторів',
    kind: 'bonus',
    accent: '#059669',
    bgTint: '#E2FBF0',
    items: [
      { level: 1, name: 'Гвинтик часу (Ч.1/3)', sellValue: 4 },
      { level: 2, name: 'Шестерня часу (Ч.2/3)', sellValue: 10 },
      { level: 3, name: 'Механізм часу (Ч.3/3)', sellValue: 22 },
      { level: 4, name: 'Картка відновлення генераторів', sellValue: 50, collectValue: 1 },
    ],
  },
  boostUpgrade: {
    id: 'boostUpgrade',
    title: 'Підвищення рівня',
    kind: 'bonus',
    accent: '#9333EA',
    bgTint: '#F4E9FF',
    items: [
      { level: 1, name: 'Уламок зірки (Ч.1/3)', sellValue: 5 },
      { level: 2, name: 'Промінь зірки (Ч.2/3)', sellValue: 12 },
      { level: 3, name: 'Кристал росту (Ч.3/3)', sellValue: 26 },
      { level: 4, name: 'Картка підвищення рівня', sellValue: 60, collectValue: 1 },
    ],
  },
};

export const INITIAL_TOWN_TASKS: TownTask[] = [
  // Глава 1: Світанок у містечку
  {
    id: 'task_awning',
    chapter: 1,
    title: 'Навіс пекарні',
    description: 'Встановити смугастий тент від сонця над вітриною.',
    storyNote: 'Оксана всміхається: «Тепер круасани не боятимуться спеки!»',
    cost: 1,
    costCurrency: 'stars',
    rewardGems: 3,
    rewardEnergy: 20,
    completed: false,
  },
  {
    id: 'task_flowerbed',
    chapter: 1,
    title: 'Центральна клумба',
    description: 'Висадити тюльпани й ромашки біля стежки.',
    storyNote: 'Дід Петро дбайливо поливає перші бутони на площі.',
    cost: 2,
    costCurrency: 'stars',
    rewardGems: 4,
    rewardEnergy: 25,
    completed: false,
  },
  {
    id: 'task_benches',
    chapter: 1,
    title: 'Дерев’яні лавочки',
    description: 'Оновити місця для відпочинку у сквері.',
    storyNote: 'Марійка закручує останній шуруп — відпочинок готовий!',
    cost: 2,
    costCurrency: 'stars',
    rewardGems: 5,
    rewardEnergy: 30,
    completed: false,
  },
  {
    id: 'task_lanterns',
    chapter: 1,
    title: 'Вечірні ліхтарі',
    description: 'Запалити тепле світло вздовж променаду.',
    storyNote: 'Глава 1 завершена! Містечко засяяло затишними вогниками.',
    cost: 3,
    costCurrency: 'stars',
    rewardGems: 8,
    rewardEnergy: 40,
    completed: false,
  },
  // Глава 2: Велике свято
  {
    id: 'task_cafe_terrace',
    chapter: 2,
    title: 'Тераса кав’ярні',
    description: 'Розставити круглі столики для ранкової кави.',
    storyNote: 'Софія готує фірмовий лате для перших гостей тераси.',
    cost: 3,
    costCurrency: 'stars',
    rewardGems: 6,
    rewardEnergy: 35,
    completed: false,
  },
  {
    id: 'task_fountain',
    chapter: 2,
    title: 'Мармуровий фонтан',
    description: 'Повернути прозору воду на головну площу.',
    storyNote: 'Дзвінкі струмені води освіжають усю околицю!',
    cost: 4,
    costCurrency: 'stars',
    rewardGems: 8,
    rewardEnergy: 45,
    completed: false,
  },
  {
    id: 'task_arch',
    chapter: 2,
    title: 'Квіткова арка',
    description: 'Прикрасити вхід до саду живими гірляндами.',
    storyNote: 'Гості вже фотографуються під квітучою аркою.',
    cost: 4,
    costCurrency: 'stars',
    rewardGems: 10,
    rewardEnergy: 50,
    completed: false,
  },
  {
    id: 'task_festival',
    chapter: 2,
    title: 'Ярмаркова площа',
    description: 'Підготувати містечко до великого свята!',
    storyNote: 'Глава 2 завершена! Уся площа святкує вашу перемогу.',
    cost: 5,
    costCurrency: 'stars',
    rewardGems: 14,
    rewardEnergy: 70,
    completed: false,
  },
  // Глава 3: Морська гавань і алхімія
  {
    id: 'task_pier',
    chapter: 3,
    title: 'Дерев’яний причал',
    description: 'Укріпити берег для човнів мандрівників.',
    storyNote: 'Шум прибою кличе до нових скарбів за горизонтом!',
    cost: 5,
    costCurrency: 'stars',
    rewardGems: 10,
    rewardEnergy: 55,
    completed: false,
  },
  {
    id: 'task_lighthouse',
    chapter: 3,
    title: 'Старий маяк',
    description: 'Відновити вогонь, що веде кораблі додому.',
    storyNote: 'Маяк знову освітлює шлях морякам у сутінках.',
    cost: 6,
    costCurrency: 'stars',
    rewardGems: 12,
    rewardEnergy: 60,
    completed: false,
  },
  {
    id: 'task_apothecary',
    chapter: 3,
    title: 'Лавка травника',
    description: 'Облаштувати полиці для зілля й настоянок.',
    storyNote: 'Теплий аромат м’яти та шавлії заповнює вуличку.',
    cost: 6,
    costCurrency: 'stars',
    rewardGems: 14,
    rewardEnergy: 65,
    completed: false,
  },
  {
    id: 'task_sea_gate',
    chapter: 3,
    title: 'Гавань капітана',
    description: 'Урочисто відкрити морські ворота міста!',
    storyNote: 'Глава 3 завершена! Перший корабель привозить дарунки.',
    cost: 7,
    costCurrency: 'stars',
    rewardGems: 20,
    rewardEnergy: 85,
    completed: false,
  },
  // Глава 4: Зоряна обсерваторія
  {
    id: 'task_gem_shop',
    chapter: 4,
    title: 'Ювелірна вітрина',
    description: 'Виставити найкращі самоцвіти на оксамиті.',
    storyNote: 'Вітрина виблискує, мов скарбниця під ранковим сонцем.',
    cost: 7,
    costCurrency: 'stars',
    rewardGems: 14,
    rewardEnergy: 65,
    completed: false,
  },
  {
    id: 'task_planetarium',
    chapter: 4,
    title: 'Купол планетарію',
    description: 'Намалювати золоті сузір’я на високій стелі.',
    storyNote: 'Навіть удень тут сяють далекі планети та комети.',
    cost: 8,
    costCurrency: 'stars',
    rewardGems: 16,
    rewardEnergy: 75,
    completed: false,
  },
  {
    id: 'task_observatory',
    chapter: 4,
    title: 'Великий телескоп',
    description: 'Налаштувати лінзи на найяскравішу зірку.',
    storyNote: 'З висоти вежі відкривається весь світ пригод!',
    cost: 8,
    costCurrency: 'stars',
    rewardGems: 18,
    rewardEnergy: 80,
    completed: false,
  },
  {
    id: 'task_star_crown',
    chapter: 4,
    title: 'Корона майстра',
    description: 'Завершити грандіозну пригоду майстерні!',
    storyNote: 'Глава 4 завершена! Ваше ім’я тепер легенда містечка!',
    cost: 9,
    costCurrency: 'stars',
    rewardGems: 28,
    rewardEnergy: 110,
    completed: false,
  },
];

export const STICKERS: StickerDef[] = [
  {
    id: 'stk_first_merge',
    title: 'Перше злиття',
    description: 'Об’єднайте будь-які 2 предмети.',
    chainId: 'bakery',
    level: 2,
    rewardGems: 1,
  },
  {
    id: 'stk_merge_25',
    title: 'Майстер комбінацій',
    description: 'Зробіть 25 злиттів на дошці.',
    chainId: 'garden',
    level: 5,
    rewardGems: 3,
  },
  {
    id: 'stk_orders_5',
    title: 'Улюбленець міста',
    description: 'Виконайте 5 замовлень містян.',
    chainId: 'coffee',
    level: 4,
    rewardGems: 3,
  },
  {
    id: 'stk_baker',
    title: 'Солодкий ранок',
    description: 'Відкрийте предмет 5-го рівня у Випічці.',
    chainId: 'bakery',
    level: 5,
    rewardGems: 3,
  },
  {
    id: 'stk_football',
    title: 'Дух стадіону',
    description: 'Відкрийте предмет 5-го рівня у Футболі.',
    chainId: 'football',
    level: 5,
    rewardGems: 3,
  },
  {
    id: 'stk_tech',
    title: 'Цифровий геній',
    description: 'Відкрийте предмет 5-го рівня у Техніці.',
    chainId: 'tech',
    level: 5,
    rewardGems: 3,
  },
  {
    id: 'stk_dolls',
    title: 'Світ іграшок',
    description: 'Відкрийте предмет 5-го рівня у Ляльках.',
    chainId: 'dolls',
    level: 5,
    rewardGems: 3,
  },
  {
    id: 'stk_penguins',
    title: 'Крижаний друг',
    description: 'Відкрийте предмет 5-го рівня у Пінгвінах.',
    chainId: 'penguins',
    level: 5,
    rewardGems: 3,
  },
  {
    id: 'stk_webs',
    title: 'Весняне прибирання',
    description: 'Звільніть 3 клітинки з павутинням.',
    chainId: 'tools',
    level: 6,
    rewardGems: 2,
  },
  {
    id: 'stk_chapter_1',
    title: 'Вогники площі',
    description: 'Завершіть Главу 1 «Світанок у містечку».',
    chainId: 'xp',
    level: 4,
    rewardGems: 5,
  },
  {
    id: 'stk_marine',
    title: 'Скарб моря',
    description: 'Відкрийте предмет 5-го рівня у Морських скарбах.',
    chainId: 'marine',
    level: 5,
    rewardGems: 4,
  },
  {
    id: 'stk_potions',
    title: 'Таємниця зілля',
    description: 'Відкрийте предмет 5-го рівня в Алхімії.',
    chainId: 'potions',
    level: 5,
    rewardGems: 4,
  },
  {
    id: 'stk_astronomy',
    title: 'Зоряний шлях',
    description: 'Відкрийте предмет 5-го рівня у Космосі.',
    chainId: 'astronomy',
    level: 5,
    rewardGems: 4,
  },
  {
    id: 'stk_jewelry',
    title: 'Блиск корони',
    description: 'Відкрийте предмет 5-го рівня у Ювелірній справі.',
    chainId: 'jewelry',
    level: 5,
    rewardGems: 5,
  },
  {
    id: 'stk_chapter_3',
    title: 'Капітан гавані',
    description: 'Завершіть Главу 3 «Морська гавань і алхімія».',
    chainId: 'marine',
    level: 7,
    rewardGems: 8,
  },
  {
    id: 'stk_chapter_4',
    title: 'Легенда зірок',
    description: 'Завершіть Главу 4 «Зоряна обсерваторія».',
    chainId: 'astronomy',
    level: 8,
    rewardGems: 12,
  },
];

export function isStickerUnlocked(stickerId: string, state: SaveState): boolean {
  const disc = new Set(state.discovered);
  switch (stickerId) {
    case 'stk_first_merge':
      return state.totalMergesCount >= 1;
    case 'stk_merge_25':
      return state.totalMergesCount >= 25;
    case 'stk_orders_5':
      return state.completedOrdersCount >= 5;
    case 'stk_baker':
      return disc.has('bakery:5');
    case 'stk_football':
      return disc.has('football:5');
    case 'stk_tech':
      return disc.has('tech:5');
    case 'stk_dolls':
      return disc.has('dolls:5');
    case 'stk_penguins':
      return disc.has('penguins:5');
    case 'stk_marine':
      return disc.has('marine:5');
    case 'stk_potions':
      return disc.has('potions:5');
    case 'stk_astronomy':
      return disc.has('astronomy:5');
    case 'stk_jewelry':
      return disc.has('jewelry:5');
    case 'stk_webs':
      return (state.unlockedWebsCount ?? 0) >= 3;
    case 'stk_chapter_1':
      return state.townTasks
        .filter((t) => t.chapter === 1)
        .every((t) => t.completed);
    case 'stk_chapter_3':
      return state.townTasks
        .filter((t) => t.chapter === 3)
        .every((t) => t.completed);
    case 'stk_chapter_4':
      return state.townTasks
        .filter((t) => t.chapter === 4)
        .every((t) => t.completed);
    default:
      return false;
  }
}

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDailyQuests(): DailyQuest[] {
  return [
    {
      id: 'dq_merges',
      title: 'Зроби 18 злиттів',
      metric: 'merges',
      target: 18,
      progress: 0,
      rewardCoins: 28,
      rewardGems: 1,
      rewardEnergy: 15,
      claimed: false,
    },
    {
      id: 'dq_spawns',
      title: 'Використай 28 енергії',
      metric: 'energySpent',
      target: 28,
      progress: 0,
      rewardCoins: 35,
      rewardGems: 2,
      rewardEnergy: 20,
      rewardBonusItem: { chainId: 'energy', level: 2 },
      claimed: false,
    },
    {
      id: 'dq_orders',
      title: 'Виконай 4 замовлення',
      metric: 'orders',
      target: 4,
      progress: 0,
      rewardCoins: 55,
      rewardGems: 3,
      rewardEnergy: 25,
      rewardBonusItem: { chainId: 'coin', level: 3 },
      claimed: false,
    },
  ];
}

export function getItemDef(chainId: ChainId, level: number) {
  const chain = CHAINS[chainId];
  return chain.items[Math.min(level - 1, chain.items.length - 1)];
}

export function getMaxLevel(chainId: ChainId): number {
  return CHAINS[chainId].items.length;
}

export function getGenPartName(chainId: ChainId, level: number): string {
  const genKey = `gen_${chainId}` as GeneratorId;
  const genName = genKey in GENERATORS ? GENERATORS[genKey].name : 'Генератор';
  if (level <= 1) return `Деталь: ${genName}`;
  if (level === 2) return `Каркас: ${genName}`;
  return `Майже готовий: ${genName}`;
}

export function getGenPartSellValue(level: number): number {
  return level * 5;
}

export function getXpNeededForLevel(level: number): number {
  if (level <= 1) return 45;
  return Math.round(45 + (level - 1) * 42 + Math.pow(level - 1, 1.75) * 14);
}

export function getStorageExpandCost(currentCapacity: number): number {
  return 60 + (currentCapacity - 6) * 45;
}

export const BACKDROPS: BackdropDef[] = [
  {
    id: 'workshop',
    title: 'Затишна майстерня',
    description: 'Теплий ранковий куточок із пекарнею та садом.',
    imageUrl: workshopBackdrop,
    unlockLabel: 'Відкрито з самого початку',
    bgColor: '#DCE6D9',
    overlayGradient:
      'linear-gradient(180deg, rgba(244,248,240,0.42) 0%, rgba(220,234,216,0.58) 100%)',
    frameGradient: 'linear-gradient(180deg, #8A6243 0%, #63432C 100%)',
    frameShadow: '0 10px 24px rgba(47,38,31,0.26), 0 3px 0 #4C3321, inset 0 1.5px 0 rgba(255,235,205,0.32)',
    gridBg: '#6E563F',
  },
  {
    id: 'meadow',
    title: 'Квітучий луг',
    description: 'Сонячна стежка серед пастельних тюльпанів і хмаринок.',
    imageUrl: meadowBackdrop,
    unlockLabel: 'Досягніть 2-го рівня або виконайте 1 завдання глави',
    bgColor: '#DDF0DE',
    overlayGradient:
      'linear-gradient(180deg, rgba(247,252,244,0.34) 0%, rgba(214,238,214,0.52) 100%)',
    frameGradient: 'linear-gradient(180deg, #9C7245 0%, #73502D 100%)',
    frameShadow: '0 10px 24px rgba(46,56,36,0.24), 0 3px 0 #593D21, inset 0 1.5px 0 rgba(255,244,214,0.38)',
    gridBg: '#7A5E3E',
  },
  {
    id: 'evening',
    title: 'Вечірня набережна',
    description: 'Золотий захід сонця, гірлянди ліхтариків і морський бриз.',
    imageUrl: eveningBackdrop,
    unlockLabel: 'Досягніть 4-го рівня або завершіть Главу 1',
    bgColor: '#F3DFDC',
    overlayGradient:
      'linear-gradient(180deg, rgba(255,238,232,0.32) 0%, rgba(242,216,214,0.50) 100%)',
    frameGradient: 'linear-gradient(180deg, #945B59 0%, #6B3C3D 100%)',
    frameShadow: '0 10px 24px rgba(68,36,42,0.28), 0 3px 0 #4F292B, inset 0 1.5px 0 rgba(255,222,220,0.32)',
    gridBg: '#6F4849',
  },
  {
    id: 'winter',
    title: 'Зимове село',
    description: 'М’який лавандовий вечір, засніжені ялинки та світло іглу.',
    imageUrl: winterBackdrop,
    unlockLabel: 'Досягніть 6-го рівня або відкрийте 3 наклейки',
    bgColor: '#DFECF8',
    overlayGradient:
      'linear-gradient(180deg, rgba(238,246,255,0.30) 0%, rgba(218,228,248,0.48) 100%)',
    frameGradient: 'linear-gradient(180deg, #6A7EA3 0%, #485B7E 100%)',
    frameShadow: '0 10px 24px rgba(36,49,74,0.28), 0 3px 0 #344461, inset 0 1.5px 0 rgba(232,243,255,0.4)',
    gridBg: '#506180',
  },
];

export const LOGIN_REWARDS: LoginRewardDef[] = [
  { day: 1, label: '+20 ен.', coins: 0, gems: 0, energy: 20, dice: 0 },
  { day: 2, label: '+30 мон.', coins: 30, gems: 0, energy: 0, dice: 0 },
  { day: 3, label: '+3 крист.', coins: 0, gems: 3, energy: 0, dice: 0 },
  { day: 4, label: '+1 кубик', coins: 0, gems: 0, energy: 10, dice: 1 },
  { day: 5, label: '+40 ен.', coins: 0, gems: 0, energy: 40, dice: 0 },
  { day: 6, label: '+5 крист.', coins: 20, gems: 5, energy: 0, dice: 0 },
  {
    day: 7,
    label: 'Скриня!',
    coins: 50,
    gems: 8,
    energy: 35,
    dice: 2,
    parcel: { chainId: 'coin', level: 4, label: 'Подарунок 7-го дня' },
  },
];

export function getBackdropDef(id: BackdropId): BackdropDef {
  return BACKDROPS.find((b) => b.id === id) ?? BACKDROPS[0];
}

export function isBackdropUnlocked(id: BackdropId, state: SaveState): boolean {
  if (id === 'workshop') return true;
  if (state.unlockedBackdrops?.includes(id)) return true;
  switch (id) {
    case 'meadow':
      return state.level >= 2 || state.townTasks.some((t) => t.completed);
    case 'evening':
      return (
        state.level >= 4 ||
        state.townTasks.filter((t) => t.chapter === 1).every((t) => t.completed)
      );
    case 'winter':
      return state.level >= 6 || (state.claimedStickers?.length ?? 0) >= 3;
    default:
      return false;
  }
}

export const SEASON_TIERS: SeasonTierDef[] = [
  { tier: 1, pointsNeeded: 10, rewardCoins: 20, rewardGems: 1, rewardEnergy: 15, rewardDice: 1 },
  { tier: 2, pointsNeeded: 25, rewardCoins: 30, rewardGems: 2, rewardEnergy: 20, rewardDice: 1 },
  {
    tier: 3,
    pointsNeeded: 45,
    rewardCoins: 40,
    rewardGems: 2,
    rewardEnergy: 25,
    rewardDice: 1,
    bonusItem: { chainId: 'energy', level: 2, label: 'Сезонна енергія' },
  },
  { tier: 4, pointsNeeded: 70, rewardCoins: 55, rewardGems: 3, rewardEnergy: 25, rewardDice: 2 },
  {
    tier: 5,
    pointsNeeded: 100,
    rewardCoins: 70,
    rewardGems: 4,
    rewardEnergy: 30,
    rewardDice: 2,
    bonusItem: { chainId: 'coin', level: 3, label: 'Сезонне золото' },
  },
  { tier: 6, pointsNeeded: 135, rewardCoins: 85, rewardGems: 4, rewardEnergy: 35, rewardDice: 2 },
  {
    tier: 7,
    pointsNeeded: 175,
    rewardCoins: 100,
    rewardGems: 5,
    rewardEnergy: 40,
    rewardDice: 2,
    bonusItem: { chainId: 'xp', level: 3, label: 'Зоряний сувій' },
  },
  { tier: 8, pointsNeeded: 220, rewardCoins: 120, rewardGems: 6, rewardEnergy: 45, rewardDice: 3 },
  {
    tier: 9,
    pointsNeeded: 270,
    rewardCoins: 150,
    rewardGems: 8,
    rewardEnergy: 55,
    rewardDice: 3,
    bonusItem: { chainId: 'energy', level: 3, label: 'Батарея сезону' },
  },
  {
    tier: 10,
    pointsNeeded: 330,
    rewardCoins: 220,
    rewardGems: 14,
    rewardEnergy: 80,
    rewardDice: 4,
    bonusItem: { chainId: 'coin', level: 4, label: 'Головна скриня' },
  },
  {
    tier: 11,
    pointsNeeded: 405,
    rewardCoins: 260,
    rewardGems: 12,
    rewardEnergy: 70,
    rewardDice: 3,
  },
  {
    tier: 12,
    pointsNeeded: 490,
    rewardCoins: 300,
    rewardGems: 15,
    rewardEnergy: 85,
    rewardDice: 4,
    bonusItem: { chainId: 'energy', level: 4, label: 'Сонячна сфера' },
  },
  {
    tier: 13,
    pointsNeeded: 585,
    rewardCoins: 360,
    rewardGems: 18,
    rewardEnergy: 95,
    rewardDice: 4,
    bonusItem: { chainId: 'xp', level: 4, label: 'Медаль майстра' },
  },
  {
    tier: 14,
    pointsNeeded: 700,
    rewardCoins: 480,
    rewardGems: 26,
    rewardEnergy: 120,
    rewardDice: 6,
    bonusItem: { chainId: 'coin', level: 5, label: 'Скарбниця сезону' },
  },
];

// 12-tile circular Roll & Win mini-event board inspired by Playducky's Merge Away!
export const ROLL_TILES: RollTileDef[] = [
  { index: 0, label: '+1 ★', kind: 'stars', amount: 1, bgColor: '#FFF5D6', borderColor: '#E8B647', textColor: '#8C5811' },
  { index: 1, label: '+15', kind: 'coins', amount: 15, bgColor: '#FDF3E1', borderColor: '#DDA452', textColor: '#8E5718' },
  { index: 2, label: '+15', kind: 'energy', amount: 15, bgColor: '#FFF9DA', borderColor: '#E8BE2F', textColor: '#8A6305' },
  { index: 3, label: '+2', kind: 'gems', amount: 2, bgColor: '#FCE8F2', borderColor: '#EB6AA7', textColor: '#A61C5E' },
  { index: 4, label: '+25', kind: 'coins', amount: 25, bgColor: '#FDF3E1', borderColor: '#DDA452', textColor: '#8E5718' },
  { index: 5, label: '+1 🎲', kind: 'dice', amount: 1, bgColor: '#EFEAFD', borderColor: '#A085E8', textColor: '#4E3194' },
  { index: 6, label: 'Бонус', kind: 'parcel', amount: 1, bgColor: '#E6F7EE', borderColor: '#36B376', textColor: '#176E44' },
  { index: 7, label: '+20', kind: 'energy', amount: 20, bgColor: '#FFF9DA', borderColor: '#E8BE2F', textColor: '#8A6305' },
  { index: 8, label: '+3', kind: 'gems', amount: 3, bgColor: '#FCE8F2', borderColor: '#EB6AA7', textColor: '#A61C5E' },
  { index: 9, label: '+35', kind: 'coins', amount: 35, bgColor: '#FDF3E1', borderColor: '#DDA452', textColor: '#8E5718' },
  { index: 10, label: '+2 ★', kind: 'stars', amount: 2, bgColor: '#FFF5D6', borderColor: '#E8B647', textColor: '#8C5811' },
  { index: 11, label: '+25', kind: 'energy', amount: 25, bgColor: '#FFF9DA', borderColor: '#E8BE2F', textColor: '#8A6305' },
];

// 8-slice Lucky Wheel mini-event inspired by Playducky's Merge Away!
export const WHEEL_SLICES: WheelSliceDef[] = [
  { index: 0, label: '+3 крист.', kind: 'gems', amount: 3, bgColor: '#FCE1EE', textColor: '#9D174D' },
  { index: 1, label: '+25 мон.', kind: 'coins', amount: 25, bgColor: '#FFF1CC', textColor: '#8C5811' },
  { index: 2, label: '+35 ен.', kind: 'energy', amount: 35, bgColor: '#FEF6C7', textColor: '#855805' },
  { index: 3, label: '+2 🎲', kind: 'dice', amount: 2, bgColor: '#EBE4FD', textColor: '#5B21B6' },
  { index: 4, label: 'Скринька', kind: 'parcel', amount: 1, bgColor: '#DDF5E8', textColor: '#176E44' },
  { index: 5, label: '+2 ★', kind: 'stars', amount: 2, bgColor: '#FFEAB8', textColor: '#8E5718' },
  { index: 6, label: '+1 крист.', kind: 'gems', amount: 1, bgColor: '#FDE8F3', textColor: '#9D174D' },
  { index: 7, label: '+45 мон.', kind: 'coins', amount: 45, bgColor: '#FCE9C4', textColor: '#8C5811' },
];
