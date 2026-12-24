import bakerAvatar from '../assets/images/citizen_baker_1798126562605.jpg';
import baristaAvatar from '../assets/images/citizen_barista_1798126562418.jpg';
import carpenterAvatar from '../assets/images/citizen_carpenter_1798126560740.jpg';
import gardenerAvatar from '../assets/images/citizen_gardener_1798126560542.jpg';
import { ChainDef, ChainId, CitizenDef, GeneratorDef, GeneratorId, TownTask } from './types';

export const BOARD_COLS = 7;
export const BOARD_ROWS = 9;
export const BOARD_SIZE = BOARD_COLS * BOARD_ROWS;

export const MAX_ENERGY = 100;
export const ENERGY_RECHARGE_MS = 15_000; // +1 energy every 15s for breezy web gameplay
export const MAX_STORAGE_CAPACITY = 12;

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
    unlockLevel: 1,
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
    unlockLevel: 2,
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
    unlockLevel: 1,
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
    unlockLevel: 1,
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
    unlockLevel: 1,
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
    unlockLevel: 1,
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
  {
    id: 'task_awning',
    title: 'Навіс пекарні',
    description: 'Встановити смугастий тент від сонця над вітриною.',
    cost: 40,
    rewardGems: 3,
    rewardEnergy: 20,
    completed: false,
  },
  {
    id: 'task_flowerbed',
    title: 'Центральна клумба',
    description: 'Висадити тюльпани й ромашки біля стежки.',
    cost: 80,
    rewardGems: 4,
    rewardEnergy: 25,
    completed: false,
  },
  {
    id: 'task_benches',
    title: 'Дерев’яні лавочки',
    description: 'Оновити місця для відпочинку у сквері.',
    cost: 140,
    rewardGems: 5,
    rewardEnergy: 30,
    completed: false,
  },
  {
    id: 'task_lanterns',
    title: 'Вечірні ліхтарі',
    description: 'Запалити тепле світло вздовж променаду.',
    cost: 220,
    rewardGems: 6,
    rewardEnergy: 35,
    completed: false,
  },
  {
    id: 'task_cafe_terrace',
    title: 'Тераса кав’ярні',
    description: 'Розставити круглі столики для ранкової кави.',
    cost: 320,
    rewardGems: 8,
    rewardEnergy: 40,
    completed: false,
  },
  {
    id: 'task_fountain',
    title: 'Мармуровий фонтан',
    description: 'Повернути прозору воду на головну площу.',
    cost: 480,
    rewardGems: 10,
    rewardEnergy: 50,
    completed: false,
  },
  {
    id: 'task_arch',
    title: 'Квіткова арка',
    description: 'Прикрасити вхід до саду живими гірляндами.',
    cost: 680,
    rewardGems: 12,
    rewardEnergy: 60,
    completed: false,
  },
  {
    id: 'task_festival',
    title: 'Ярмаркова площа',
    description: 'Підготувати містечко до великого свята!',
    cost: 950,
    rewardGems: 20,
    rewardEnergy: 100,
    completed: false,
  },
];

export function getItemDef(chainId: ChainId, level: number) {
  const chain = CHAINS[chainId];
  return chain.items[Math.min(level - 1, chain.items.length - 1)];
}

export function getMaxLevel(chainId: ChainId): number {
  return CHAINS[chainId].items.length;
}

export function getXpNeededForLevel(level: number): number {
  return 35 + (level - 1) * 28;
}

export function getStorageExpandCost(currentCapacity: number): number {
  return 45 + (currentCapacity - 6) * 35;
}
