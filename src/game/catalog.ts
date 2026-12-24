import bakerAvatar from '../assets/images/citizen_baker_1798126562605.jpg';
import baristaAvatar from '../assets/images/citizen_barista_1798126562418.jpg';
import carpenterAvatar from '../assets/images/citizen_carpenter_1798126560740.jpg';
import gardenerAvatar from '../assets/images/citizen_gardener_1798126560542.jpg';
import {
  ChainDef,
  ChainId,
  CitizenDef,
  DailyQuest,
  GeneratorDef,
  GeneratorId,
  SaveState,
  StickerDef,
  TownTask,
} from './types';

export const BOARD_COLS = 7;
export const BOARD_ROWS = 9;
export const BOARD_SIZE = BOARD_COLS * BOARD_ROWS;

export const MAX_ENERGY = 100;
export const ENERGY_RECHARGE_MS = 15_000; // +1 energy every 15s for breezy web gameplay
export const MAX_STORAGE_CAPACITY = 12;
export const BUBBLE_DURATION_MS = 60_000; // 60s before bubble pops into bonus coin
export const GENERATOR_RECHARGE_GEM_COST = 2;
export const FREE_DAILY_ENERGY = 25;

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
    maxCharges: 12,
    rechargeMs: 9_000,
    accent: '#C96F28',
    bgTint: '#FBF0E4',
    unlockLevel: 1,
  },
  gen_garden: {
    id: 'gen_garden',
    name: 'Садовий ящик',
    chainId: 'garden',
    description: 'Дарує насіння та паростки для садових квітів.',
    maxCharges: 12,
    rechargeMs: 9_000,
    accent: '#2B8259',
    bgTint: '#E9F5EE',
    unlockLevel: 1,
  },
  gen_tools: {
    id: 'gen_tools',
    name: 'Скринька майстра',
    chainId: 'tools',
    description: 'Видає цвяхи та шурупи для ремонту містечка.',
    maxCharges: 12,
    rechargeMs: 10_000,
    accent: '#4C6482',
    bgTint: '#EBF0F6',
    unlockLevel: 2,
  },
  gen_coffee: {
    id: 'gen_coffee',
    name: 'Кавоварка',
    chainId: 'coffee',
    description: 'Зерна та еспресо для затишної кав’ярні.',
    maxCharges: 10,
    rechargeMs: 11_000,
    accent: '#7A4B32',
    bgTint: '#F4EBE5',
    unlockLevel: 3,
  },
  gen_football: {
    id: 'gen_football',
    name: 'Спортивна сумка',
    chainId: 'football',
    description: 'Видає футбольне екіпірування та кубки.',
    maxCharges: 12,
    rechargeMs: 9_000,
    accent: '#1E7E4E',
    bgTint: '#E6F5EC',
    unlockLevel: 4,
  },
  gen_tech: {
    id: 'gen_tech',
    name: 'Коробка гаджетів',
    chainId: 'tech',
    description: 'Збирає аксесуари та комп’ютерну техніку.',
    maxCharges: 12,
    rechargeMs: 10_000,
    accent: '#2D6BA3',
    bgTint: '#E8F2FA',
    unlockLevel: 5,
  },
  gen_dolls: {
    id: 'gen_dolls',
    name: 'Скриня іграшок',
    chainId: 'dolls',
    description: 'Створює милі дитячі ляльки та аксесуари.',
    maxCharges: 12,
    rechargeMs: 9_500,
    accent: '#C4537A',
    bgTint: '#FBEBF1',
    unlockLevel: 6,
  },
  gen_penguins: {
    id: 'gen_penguins',
    name: 'Крижана брила',
    chainId: 'penguins',
    description: 'Приховує крижинки, яйця та веселих пінгвінів.',
    maxCharges: 12,
    rechargeMs: 9_500,
    accent: '#2A7B9B',
    bgTint: '#E6F4F9',
    unlockLevel: 7,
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
    rewardGems: 18,
    rewardEnergy: 90,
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
    case 'stk_webs':
      return (state.unlockedWebsCount ?? 0) >= 3;
    case 'stk_chapter_1':
      return state.townTasks
        .filter((t) => t.chapter === 1)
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
      title: 'Зроби 12 злиттів',
      metric: 'merges',
      target: 12,
      progress: 0,
      rewardCoins: 25,
      rewardGems: 1,
      rewardEnergy: 15,
      claimed: false,
    },
    {
      id: 'dq_spawns',
      title: 'Використай 18 енергії',
      metric: 'energySpent',
      target: 18,
      progress: 0,
      rewardCoins: 30,
      rewardGems: 2,
      rewardEnergy: 20,
      rewardBonusItem: { chainId: 'energy', level: 2 },
      claimed: false,
    },
    {
      id: 'dq_orders',
      title: 'Виконай 3 замовлення',
      metric: 'orders',
      target: 3,
      progress: 0,
      rewardCoins: 45,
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

export function getXpNeededForLevel(level: number): number {
  return Math.round(30 + (level - 1) * 18 + (level - 1) * (level - 1) * 5);
}

export function getStorageExpandCost(currentCapacity: number): number {
  return 45 + (currentCapacity - 6) * 35;
}
