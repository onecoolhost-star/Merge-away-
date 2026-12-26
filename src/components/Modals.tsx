import { useState } from 'react';
import {
  Check,
  ChevronRight,
  Coins,
  Dices,
  Gem,
  Gift,
  Image as ImageIcon,
  Lock,
  PiggyBank,
  Plus,
  Search,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';
import {
  BACKDROPS,
  CHAINS,
  CITIZENS,
  FREE_DAILY_ENERGY,
  GENERATORS,
  LOGIN_REWARDS,
  MAX_GEN_PART_LEVEL,
  MAX_STORAGE_CAPACITY,
  PIGGY_TARGET,
  ROLL_TILES,
  SEASON_TIERS,
  STAR_CHEST_TARGET,
  STICKERS,
  WHEEL_EXTRA_SPIN_GEM_COST,
  WHEEL_SLICES,
  getGenPartName,
  getGeneratorDropTable,
  getGeneratorStats,
  getItemDef,
  getSecondarySourcesForChain,
  getStorageExpandCost,
  getTodayKey,
  isBackdropUnlocked,
  isStickerUnlocked,
} from '../game/catalog';
import { discoveryKey } from '../game/engine';
import {
  ActiveModal,
  BackdropId,
  BoardItem,
  ChainId,
  DailyQuest,
  GeneratorId,
  InfoTarget,
  Order,
  SaveState,
  TownTask,
} from '../game/types';
import { ItemArtwork } from './ItemArtwork';
import { CitizenAvatar } from './CitizenAvatar';

interface TitleOverlayProps {
  hasSave: boolean;
  onStart: (fresh: boolean) => void;
}

export function TitleOverlay({ hasSave, onStart }: TitleOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F261F]/48 backdrop-blur-xs animate-modal-backdrop">
      <div className="relative overflow-hidden w-full max-w-[440px] rounded-[30px] bg-gradient-to-b from-[#FFFDF8] via-[#FFF9EE] to-[#F7E8CF] border-4 border-[#E5B869] p-6 sm:p-7 shadow-[0_24px_60px_rgba(47,30,18,0.38),0_6px_0_#B38239,inset_0_2px_0_rgba(255,255,255,0.95)] text-center animate-modal-pop">
        {/* Rotating golden storybook sunburst rays behind hero trio */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full opacity-55 animate-sunburst-spin"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(255,214,88,0.36) 0deg 18deg, transparent 18deg 36deg, rgba(255,214,88,0.36) 36deg 54deg, transparent 54deg 72deg, rgba(255,214,88,0.36) 72deg 90deg, transparent 90deg 108deg, rgba(255,214,88,0.36) 108deg 126deg, transparent 126deg 144deg, rgba(255,214,88,0.36) 144deg 162deg, transparent 162deg 180deg, rgba(255,214,88,0.36) 180deg 198deg, transparent 198deg 216deg, rgba(255,214,88,0.36) 216deg 234deg, transparent 234deg 252deg, rgba(255,214,88,0.36) 252deg 270deg, transparent 270deg 288deg, rgba(255,214,88,0.36) 288deg 306deg, transparent 306deg 324deg, rgba(255,214,88,0.36) 324deg 342deg, transparent 342deg 360deg)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(255,220,100,0.48)_0%,rgba(255,220,100,0)_70%)]"
        />

        <div className="relative flex items-center justify-center -space-x-3 mb-2">
          <CitizenAvatar citizenId="baker" size="md" className="ring-3 ring-white shadow-md" />
          <CitizenAvatar citizenId="gardener" size="lg" className="ring-3 ring-[#FFE066] z-10 shadow-xl" />
          <CitizenAvatar citizenId="carpenter" size="md" className="ring-3 ring-white shadow-md" />
          <span aria-hidden="true" className="absolute -top-1 right-16 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_6px_#FFE066] animate-gen-sparkle" />
          <span aria-hidden="true" className="absolute top-3 left-14 w-2 h-2 rounded-full bg-[#FFF7B2] shadow-[0_0_5px_#F5B727] animate-gen-sparkle" style={{ animationDelay: '0.8s' }} />
        </div>

        {/* Playducky-style glossy title ribbon with overlapping seam */}
        <div className="relative inline-block -mt-1 px-6 py-2 rounded-2xl bg-gradient-to-b from-[#FFD24C] via-[#F49D1A] to-[#D97706] border-2 border-[#FFF6C4] shadow-[0_4px_0_#9E5204,0_8px_18px_rgba(120,60,10,0.32),inset_0_2px_0_rgba(255,255,255,0.65)]">
          <h1 className="font-display font-extrabold text-2xl sm:text-[27px] text-white tracking-tight drop-shadow-[0_2px_0_#7A3B03]">
            Майстерня Злиття
          </h1>
        </div>

        <p className="relative text-xs sm:text-sm text-[#614935] mt-3 leading-relaxed max-w-[36ch] mx-auto font-semibold">
          Зливайте 16 ланцюжків (основні до 12 рівнів!), збирайте генератори з деталей, крутіть «Колесо удачі» та відкривайте казкові локації!
        </p>

        {/* Fanned storybook postcard strip */}
        <div className="relative flex items-center justify-center -space-x-2.5 mt-4 mb-1">
          {BACKDROPS.map((bp, i) => {
            const tilts = ['-rotate-6', '-rotate-2', 'rotate-2', 'rotate-6'];
            return (
              <div
                key={bp.id}
                className={`w-16 h-11 rounded-xl overflow-hidden border-2 border-white shadow-[0_5px_12px_rgba(47,30,18,0.28)] ${tilts[i % tilts.length]}`}
                title={bp.title}
              >
                <img
                  src={bp.imageUrl}
                  alt={bp.title}
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>

        <div className="relative grid grid-cols-3 gap-2 mt-4 pt-4 border-t-2 border-[#E6D4B8] text-[11px] font-bold text-[#5B412C]">
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#FFFDF2] to-[#F7E0B0] border-2 border-[#DFBE7D] p-1 shadow-xs">
              <ItemArtwork kind="generator" chainId="bakery" level={1} />
            </div>
            <span>Тисніть генератор</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#F4FCF7] to-[#D4F2E1] border-2 border-[#96D9B5] p-1 shadow-xs">
              <ItemArtwork kind="item" chainId="garden" level={5} />
            </div>
            <span>Зливайте пари</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#FFF9E6] to-[#FCE6A6] border-2 border-[#E6C574] p-1 shadow-xs">
              <ItemArtwork kind="bonus" chainId="coin" level={3} />
            </div>
            <span>Збирайте призи</span>
          </div>
        </div>

        <div className="relative flex flex-col gap-2 mt-5">
          <button
            type="button"
            onClick={() => onStart(false)}
            className="gloss-cap w-full py-3 rounded-2xl bg-gradient-to-b from-[#34DE85] via-[#1FA861] to-[#148248] hover:brightness-105 active:translate-y-[2px] text-white font-display font-extrabold text-lg tracking-wide transition-all cursor-pointer shadow-[0_4px_0_#0E5C33,0_8px_18px_rgba(20,130,72,0.3)] border-2 border-[#9FF5C7]"
          >
            <span className="relative z-10 drop-shadow-[0_1.5px_0_#0E5C33]">
              {hasSave ? 'Продовжити гру' : 'Грати!'}
            </span>
          </button>
          {hasSave && (
            <button
              type="button"
              onClick={() => onStart(true)}
              className="w-full py-2 rounded-xl bg-[#EFE2CC] hover:bg-[#E6D4B8] border border-[#D4BA93] text-[#5B412C] font-bold text-xs transition-colors cursor-pointer"
            >
              Нова гра
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface GameModalsProps {
  activeModal: ActiveModal;
  gameState: SaveState;
  storage: (BoardItem | null)[];
  storageCapacity: number;
  coins: number;
  gems: number;
  stars: number;
  level: number;
  energy: number;
  maxEnergy: number;
  discovered: string[];
  claimedDiscoveries: string[];
  claimedStickers: string[];
  dailyQuests: DailyQuest[];
  dailyFreeEnergyClaimed: boolean;
  townTasks: TownTask[];
  orders: Order[];
  infoTarget: InfoTarget | null;
  newlyUnlockedGenIds: GeneratorId[];
  board: (BoardItem | null)[];
  dice: number;
  rollPosition: number;
  rollLaps: number;
  lastDiceValue: number | null;
  lastRollReward: string | null;
  isRolling: boolean;
  seasonPoints: number;
  claimedSeasonTiers: number[];
  selectedBackdrop: BackdropId;
  loginStreakDay: number;
  lastLoginClaimDate: string;
  piggyProgress: number;
  lastWheelSpinDate: string;
  wheelRotation: number;
  isWheelSpinning: boolean;
  lastWheelReward: string | null;
  starChestProgress: number;
  onClose: () => void;
  onRetrieveFromStorage: (slotIndex: number) => void;
  onExpandStorage: () => void;
  onClaimDiscovery: (chainId: ChainId, level: number) => void;
  onClaimSticker: (stickerId: string) => void;
  onClaimDailyQuest: (questId: string) => void;
  onClaimSeasonTier: (tier: number) => void;
  onClaimLoginReward: () => void;
  onClaimPiggy: () => void;
  onClaimStarChest: () => void;
  onSpinWheel: (paid: boolean) => void;
  onRollDice: () => void;
  onSelectBackdrop: (id: BackdropId) => void;
  onClaimFreeEnergy: () => void;
  onBuyEnergy: (amount: number, gemCost: number) => void;
  onBuyDiceWithCoins: () => void;
  onBuyParcelWithCoins: () => void;
  onCompleteTownTask: (taskId: string) => void;
  onChangeInfoTarget: (target: InfoTarget) => void;
  onFocusGenerator: (chainId: ChainId) => void;
  onReplayTutorial?: () => void;
  onConfirmReset: () => void;
}

const ORDERED_CHAINS: ChainId[] = [
  'bakery',
  'garden',
  'tools',
  'coffee',
  'football',
  'tech',
  'dolls',
  'penguins',
  'art',
  'music',
  'picnic',
  'camping',
  'marine',
  'potions',
  'astronomy',
  'jewelry',
  'coin',
  'energy',
  'xp',
];

export function GameModals({
  activeModal,
  gameState,
  storage,
  storageCapacity,
  coins,
  gems,
  stars,
  level,
  energy,
  maxEnergy,
  discovered,
  claimedDiscoveries,
  claimedStickers,
  dailyQuests,
  dailyFreeEnergyClaimed,
  townTasks,
  orders,
  infoTarget,
  newlyUnlockedGenIds,
  board,
  dice,
  rollPosition,
  rollLaps,
  lastDiceValue,
  lastRollReward,
  isRolling,
  seasonPoints,
  claimedSeasonTiers,
  selectedBackdrop,
  loginStreakDay,
  lastLoginClaimDate,
  piggyProgress,
  lastWheelSpinDate,
  wheelRotation,
  isWheelSpinning,
  lastWheelReward,
  starChestProgress,
  onClose,
  onRetrieveFromStorage,
  onExpandStorage,
  onClaimDiscovery,
  onClaimSticker,
  onClaimDailyQuest,
  onClaimSeasonTier,
  onClaimLoginReward,
  onClaimPiggy,
  onClaimStarChest,
  onSpinWheel,
  onRollDice,
  onSelectBackdrop,
  onClaimFreeEnergy,
  onBuyEnergy,
  onBuyDiceWithCoins,
  onBuyParcelWithCoins,
  onCompleteTownTask,
  onChangeInfoTarget,
  onFocusGenerator,
  onReplayTutorial,
  onConfirmReset,
}: GameModalsProps) {
  const [collectionTab, setCollectionTab] = useState<'chains' | 'stickers' | 'generators'>(
    'chains'
  );
  const [eventsTab, setEventsTab] = useState<'daily' | 'season' | 'roll' | 'wheel'>('daily');
  const [townTab, setTownTab] = useState<'story' | 'themes'>('story');

  if (activeModal === 'none') return null;

  const discoveredSet = new Set(discovered);
  const claimedSet = new Set(claimedDiscoveries);
  const claimedStickerSet = new Set(claimedStickers);
  const claimedSeasonSet = new Set(claimedSeasonTiers);
  const expandCost = getStorageExpandCost(storageCapacity);

  const claimableChainsCount = discovered.filter((k) => !claimedSet.has(k)).length;
  const claimableStickersCount = STICKERS.filter(
    (s) => isStickerUnlocked(s.id, gameState) && !claimedStickerSet.has(s.id)
  ).length;
  const claimableDailyCount = dailyQuests.filter(
    (q) => q.progress >= q.target && !q.claimed
  ).length;
  const piggyReady = piggyProgress >= PIGGY_TARGET;
  const freeWheelReady = lastWheelSpinDate !== getTodayKey();
  const claimableSeasonCount =
    SEASON_TIERS.filter(
      (t) => seasonPoints >= t.pointsNeeded && !claimedSeasonSet.has(t.tier)
    ).length + (piggyReady ? 1 : 0);

  const totalCatalogItems = ORDERED_CHAINS.reduce(
    (sum, cid) => sum + CHAINS[cid].items.length,
    0
  );
  const discoveredCatalogItems = ORDERED_CHAINS.reduce(
    (sum, cid) =>
      sum +
      CHAINS[cid].items.filter((i) => discoveredSet.has(discoveryKey(cid, i.level))).length,
    0
  );
  const unlockedStickersCount = STICKERS.filter((s) => isStickerUnlocked(s.id, gameState)).length;
  const catalogPct =
    totalCatalogItems > 0 ? Math.round((discoveredCatalogItems / totalCatalogItems) * 100) : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F2015]/48 backdrop-blur-xs animate-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] max-h-[85vh] overflow-y-auto rounded-[28px] bg-gradient-to-b from-[#FFFDF8] via-[#FFF9EE] to-[#F6E8CF] border-4 border-[#E5B869] p-4 sm:p-6 shadow-[0_24px_60px_rgba(47,30,18,0.38),0_6px_0_#A67830,inset_0_2px_0_rgba(255,255,255,0.95)] animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Playducky glossy ribbon header */}
        <div className="relative flex items-center justify-between gap-3 mb-4 pb-3 border-b-2 border-[#E7D5B8]">
          <div className="gloss-cap inline-flex items-center px-4 py-1.5 rounded-2xl bg-gradient-to-b from-[#FFCA40] via-[#F29D1A] to-[#D47306] border-2 border-[#FFF3B0] shadow-[0_3px_0_#9E5204,0_4px_10px_rgba(120,60,10,0.22)]">
            <h2 className="relative z-10 font-display font-extrabold text-base sm:text-lg text-white tracking-tight drop-shadow-[0_1.5px_0_#7A3B03]">
              {activeModal === 'storage' && 'Комора'}
              {activeModal === 'collection' && 'Книга та наклейки'}
              {activeModal === 'daily' && 'Події та бонуси'}
              {activeModal === 'energy' && 'Поповнення енергії'}
              {activeModal === 'town' && 'Глави та локації'}
              {activeModal === 'itemInfo' &&
                (infoTarget?.kind === 'generator'
                  ? 'Інформація про генератор'
                  : infoTarget?.kind === 'genPart'
                    ? 'Складання генератора з деталей'
                    : 'Ланцюжок злиття')}
              {activeModal === 'reset' && 'Почати нову гру?'}
              {activeModal === 'levelup' && `Вітаємо! Рівень ${level}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="gloss-cap w-9 h-9 rounded-full bg-gradient-to-b from-[#FF8080] via-[#E84545] to-[#C22B2B] hover:brightness-105 active:translate-y-[1px] border-2 border-[#FFF0F0] shadow-[0_3px_0_#8A1A1A] flex items-center justify-center text-white cursor-pointer shrink-0 transition-all"
            aria-label="Закрити"
          >
            <X className="relative z-10 w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* STORAGE */}
        {activeModal === 'storage' && (
          <div>
            <p className="text-xs text-[#6C5D50] mb-4">
              Натисніть на збережений предмет, щоб повернути його на дошку.
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
              {Array.from({ length: storageCapacity }).map((_, idx) => {
                const item = storage[idx];
                const def = item ? getItemDef(item.chainId, item.level) : null;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!item}
                    onClick={() => onRetrieveFromStorage(idx)}
                    className={`aspect-square rounded-2xl border p-2 flex flex-col items-center justify-center transition-colors ${
                      item
                        ? 'bg-[#FAF5EC] hover:bg-[#F0FAF4] border-[#DED2BE] hover:border-[#1B8A5A] cursor-pointer'
                        : 'bg-[#F4EEE3]/70 border-dashed border-[#D8CBB7] cursor-default'
                    }`}
                  >
                    {item && def ? (
                      <>
                        <div className="w-12 h-12">
                          <ItemArtwork kind={item.kind} chainId={item.chainId} level={item.level} />
                        </div>
                        <span className="text-[11px] font-bold text-[#3D2D22] truncate max-w-full mt-1">
                          {item.kind === 'genPart'
                            ? getGenPartName(item.chainId, item.level)
                            : def.name}
                        </span>
                        <span className="text-[10px] font-semibold text-[#8A7562] tabular-nums">
                          {item.kind === 'genPart'
                            ? `Част. ${item.level}/${MAX_GEN_PART_LEVEL}`
                            : `Рів. ${item.level}`}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-[#A39382]">Порожньо</span>
                    )}
                  </button>
                );
              })}

              {storageCapacity < MAX_STORAGE_CAPACITY && (
                <button
                  type="button"
                  disabled={coins < expandCost}
                  onClick={onExpandStorage}
                  className={`aspect-square rounded-2xl border border-dashed p-2 flex flex-col items-center justify-center gap-1 transition-colors ${
                    coins >= expandCost
                      ? 'bg-[#FDF5E1] hover:bg-[#FAEBCA] border-[#D9822B] text-[#8E5718] cursor-pointer'
                      : 'bg-[#F4EEE3] border-[#D8CBB7] text-[#9C8B7A] cursor-not-allowed'
                  }`}
                >
                  <Plus className="w-5 h-5" />
                  <span className="text-[11px] font-bold">+1 слот</span>
                  <span className="flex items-center gap-0.5 text-[11px] font-bold tabular-nums">
                    <Coins className="w-3 h-3" />
                    {expandCost}
                  </span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* COLLECTION & STICKER ALBUM */}
        {activeModal === 'collection' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EADE]">
              <button
                type="button"
                onClick={() => setCollectionTab('chains')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  collectionTab === 'chains'
                    ? 'bg-[#FFFDF8] text-[#3D2D22] shadow-xs'
                    : 'text-[#756250] hover:text-[#3D2D22]'
                }`}
              >
                Ланцюжки{claimableChainsCount > 0 ? ` (+${claimableChainsCount})` : ''}
              </button>
              <button
                type="button"
                onClick={() => setCollectionTab('stickers')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  collectionTab === 'stickers'
                    ? 'bg-[#FFFDF8] text-[#3D2D22] shadow-xs'
                    : 'text-[#756250] hover:text-[#3D2D22]'
                }`}
              >
                Наклейки{claimableStickersCount > 0 ? ` (+${claimableStickersCount})` : ''}
              </button>
              <button
                type="button"
                onClick={() => setCollectionTab('generators')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  collectionTab === 'generators'
                    ? 'bg-[#FFFDF8] text-[#3D2D22] shadow-xs'
                    : 'text-[#756250] hover:text-[#3D2D22]'
                }`}
              >
                Генератори
              </button>
            </div>

            {/* Compact Book Progress Summary */}
            <div className="rounded-2xl bg-gradient-to-r from-[#EFFAF3] to-[#F7F3E9] border border-[#C6E5D3] px-3 py-2 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#3D2D22] tabular-nums">
                <span>
                  Відкрито {discoveredCatalogItems}/{totalCatalogItems} предметів
                </span>
                <span className="text-[#1B7A4B]">
                  Наклейки {unlockedStickersCount}/{STICKERS.length}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#DCE9E1] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#20A362] to-[#34D399] transition-all duration-300"
                  style={{ width: `${catalogPct}%` }}
                />
              </div>
            </div>

            {collectionTab === 'generators' ? (
              <div className="flex flex-col gap-2.5">
                <div className="rounded-xl bg-[#EEF6FF] border border-[#BFD8F5] px-3 py-1.5 text-[10px] font-bold text-[#1E3A8A] flex items-center justify-between gap-2">
                  <span>Збирайте нові та додаткові генератори з деталей!</span>
                  <span className="shrink-0 tabular-nums font-extrabold">
                    Ч.1 → Ч.2 → Ч.3 → ⚡
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.values(GENERATORS)
                    .sort((a, b) => a.unlockLevel - b.unlockLevel)
                    .map((gen) => {
                      const unlocked = level >= gen.unlockLevel;
                      const chain = CHAINS[gen.chainId];
                      const matchingGens = board.filter(
                        (c) => c && c.kind === 'generator' && c.chainId === gen.chainId && !c.locked
                      ) as BoardItem[];
                      const onBoard = matchingGens.length > 0;
                      const bestGenLevel = matchingGens.reduce(
                        (maxLv, g) => Math.max(maxLv, g.level ?? 1),
                        1
                      );
                      const bestStats = getGeneratorStats(gen, bestGenLevel);
                      const partCount = board.filter(
                        (c) => c && c.kind === 'genPart' && c.chainId === gen.chainId
                      ).length;
                      return (
                        <div
                          key={gen.id}
                          className={`rounded-2xl border-2 p-2.5 flex items-center gap-2.5 ${
                            unlocked
                              ? 'bg-[#FFFDF8] border-[#DFD1B8]'
                              : 'bg-[#F3EDE3] border-[#E2D6C3] opacity-75'
                          }`}
                        >
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 p-0.5"
                            style={{ backgroundColor: gen.bgTint }}
                          >
                            <ItemArtwork
                              kind="generator"
                              chainId={gen.chainId}
                              level={1}
                              className={unlocked ? '' : 'grayscale opacity-55'}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-display font-bold text-xs text-[#3D2D22] truncate">
                                {gen.name}
                              </span>
                              <span
                                className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full shrink-0 tabular-nums ${
                                  onBoard
                                    ? 'bg-[#DCF5E7] text-[#176E44]'
                                    : unlocked
                                      ? 'bg-[#DBEAFE] text-[#1E3A8A]'
                                      : 'bg-[#E5D9C7] text-[#6E5B48]'
                                }`}
                              >
                                {onBoard ? `★${bestGenLevel} · ⚡${bestStats.maxCharges}` : `Рів. ${gen.unlockLevel}`}
                              </span>
                            </div>
                            <div className="text-[10px] text-[#756250] truncate mt-0.5">
                              {chain.title}
                            </div>
                            <div className="flex flex-wrap items-center gap-1 mt-1">
                              {getGeneratorDropTable(gen.id, bestGenLevel)
                                .filter((entry) => entry.rarity !== 'primary')
                                .map((entry) => {
                                  const isRare = entry.rarity === 'rare';
                                  return (
                                    <span
                                      key={entry.chainId}
                                      className={`inline-flex items-center gap-0.5 px-1 py-0.5 rounded-md border text-[8px] font-extrabold tabular-nums leading-none ${
                                        isRare
                                          ? 'bg-[#FCE7F3] border-[#F472B6] text-[#9D174D]'
                                          : 'bg-[#EFF6FF] border-[#93C5FD] text-[#1D4ED8]'
                                      }`}
                                      title={`${CHAINS[entry.chainId].title}: ${entry.percent}%`}
                                    >
                                      <span className="w-3 h-3 inline-flex items-center justify-center shrink-0">
                                        <ItemArtwork kind="item" chainId={entry.chainId} level={1} />
                                      </span>
                                      {entry.percent}%
                                    </span>
                                  );
                                })}
                            </div>
                            {onBoard ? (
                              <button
                                type="button"
                                onClick={() => {
                                  onFocusGenerator(gen.chainId);
                                  onClose();
                                }}
                                className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#20A362] hover:bg-[#198952] text-white text-[9px] font-bold cursor-pointer"
                              >
                                <Search className="w-2.5 h-2.5" />
                                Знайти{partCount > 0 ? ` · дет.: ${partCount}` : ''}
                              </button>
                            ) : partCount > 0 ? (
                              <span className="mt-1 inline-flex items-center gap-1 text-[9px] font-bold text-[#2563EB] tabular-nums">
                                Деталей на дошці: {partCount}
                              </span>
                            ) : (
                              <span className="mt-1 inline-flex items-center gap-0.5 text-[9px] font-semibold text-[#8A7562]">
                                <Lock className="w-2.5 h-2.5" />
                                Відкриється на рів. {gen.unlockLevel}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            ) : collectionTab === 'stickers' ? (
              <div className="grid grid-cols-2 gap-2.5">
                {STICKERS.map((sticker) => {
                  const unlocked = isStickerUnlocked(sticker.id, gameState);
                  const claimed = claimedStickerSet.has(sticker.id);
                  const canClaim = unlocked && !claimed;

                  return (
                    <button
                      key={sticker.id}
                      type="button"
                      disabled={!canClaim}
                      onClick={() => onClaimSticker(sticker.id)}
                      className={`relative rounded-2xl border-2 p-3 flex flex-col items-center text-center transition-colors ${
                        canClaim
                          ? 'bg-[#F0FAF4] border-[#20A362] hover:bg-[#E1F5E9] cursor-pointer'
                          : claimed
                            ? 'bg-[#FAF5EC] border-[#DFD2BC] cursor-default'
                            : 'bg-[#F3EDE3] border-[#E4D9C7] opacity-65 cursor-default'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-1.5 ${
                          unlocked ? 'bg-[#FFFDF8] shadow-xs' : 'bg-[#E9DFCE] brightness-0 opacity-20'
                        }`}
                      >
                        <ItemArtwork
                          kind={sticker.chainId === 'xp' ? 'bonus' : 'item'}
                          chainId={sticker.chainId}
                          level={sticker.level}
                          className="w-[88%] h-[88%]"
                        />
                      </div>
                      <span className="font-display font-bold text-xs text-[#3D2D22] leading-tight">
                        {sticker.title}
                      </span>
                      <span className="text-[10px] text-[#6C5D50] mt-0.5 leading-snug">
                        {sticker.description}
                      </span>
                      {canClaim && (
                        <span className="mt-2 inline-flex items-center gap-0.5 rounded-full bg-[#20A362] text-white px-2.5 py-0.5 text-[10px] font-extrabold">
                          <Gem className="w-3 h-3" />+{sticker.rewardGems}
                        </span>
                      )}
                      {claimed && (
                        <span className="mt-2 inline-flex items-center gap-0.5 text-[10px] font-bold text-[#20A362]">
                          <Check className="w-3 h-3" /> Отримано
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
            <div className="flex flex-col gap-5">
            {ORDERED_CHAINS.map((cid) => {
              const chain = CHAINS[cid];
              return (
                <div key={cid}>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <h3 className="font-display font-bold text-sm text-[#3D2D22] truncate">
                        {chain.title}
                      </h3>
                      {chain.kind === 'item' && (
                        <span
                          className={`text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-full border shrink-0 ${
                            chain.items.length >= 12
                              ? 'bg-[#FEF3C7] border-[#FBBF24] text-[#92400E]'
                              : 'bg-[#FCE7F3] border-[#F472B6] text-[#9D174D]'
                          }`}
                        >
                          {chain.items.length >= 12 ? 'Основна' : 'Рідкісна'}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-[#8A7562] tabular-nums shrink-0">
                      {chain.items.filter((i) => discoveredSet.has(discoveryKey(cid, i.level))).length}
                      /{chain.items.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {chain.items.map((def) => {
                      const key = discoveryKey(cid, def.level);
                      const found = discoveredSet.has(key);
                      const claimed = claimedSet.has(key);
                      const canClaim = found && !claimed;

                      return (
                        <button
                          key={key}
                          type="button"
                          disabled={!canClaim}
                          onClick={() => onClaimDiscovery(cid, def.level)}
                          className={`relative rounded-xl border p-2 flex flex-col items-center text-center transition-colors ${
                            canClaim
                              ? 'bg-[#F0FAF4] border-[#1B8A5A] hover:bg-[#E1F5E9] cursor-pointer'
                              : found
                                ? 'bg-[#FAF5EC] border-[#E4D9C7] cursor-default'
                                : 'bg-[#F2ECE1] border-[#E4D9C7] opacity-60 cursor-default'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 flex items-center justify-center ${
                              found ? '' : 'brightness-0 opacity-20'
                            }`}
                          >
                            <ItemArtwork
                              kind={chain.kind === 'bonus' ? 'bonus' : 'item'}
                              chainId={cid}
                              level={def.level}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-[#3D2D22] leading-tight mt-1">
                            {found ? def.name : '???'}
                          </span>
                          <span className="text-[9px] font-semibold text-[#8A7562] tabular-nums">
                            Рів. {def.level}
                          </span>
                          {canClaim && (
                            <span className="absolute -top-1.5 -right-1.5 flex items-center gap-0.5 rounded-full bg-[#DB2777] text-white px-1.5 py-0.5 text-[9px] font-extrabold shadow-xs">
                              <Gem className="w-2.5 h-2.5" />+1
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            </div>
            )}
          </div>
        )}

        {/* EVENTS HUB: DAILY QUESTS + SEASON PASS + ROLL & WIN */}
        {activeModal === 'daily' && (
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F4E9EF]">
              <button
                type="button"
                onClick={() => setEventsTab('daily')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  eventsTab === 'daily'
                    ? 'bg-[#FFFDF8] text-[#3D2D22] shadow-xs'
                    : 'text-[#7A5969] hover:text-[#3D2D22]'
                }`}
              >
                Виклики{claimableDailyCount > 0 ? ` (${claimableDailyCount})` : ''}
              </button>
              <button
                type="button"
                onClick={() => setEventsTab('season')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  eventsTab === 'season'
                    ? 'bg-[#FFFDF8] text-[#9D174D] shadow-xs'
                    : 'text-[#7A5969] hover:text-[#3D2D22]'
                }`}
              >
                Сезон{claimableSeasonCount > 0 ? ` (${claimableSeasonCount})` : ''}
              </button>
              <button
                type="button"
                onClick={() => setEventsTab('roll')}
                className={`flex-1 py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  eventsTab === 'roll'
                    ? 'bg-[#FFFDF8] text-[#5B21B6] shadow-xs'
                    : 'text-[#7A5969] hover:text-[#3D2D22]'
                }`}
              >
                Кубик{dice > 0 ? ` (${dice})` : ''}
              </button>
              <button
                type="button"
                onClick={() => setEventsTab('wheel')}
                className={`relative flex-1 py-1.5 px-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  eventsTab === 'wheel'
                    ? 'bg-[#FFFDF8] text-[#9D174D] shadow-xs'
                    : 'text-[#7A5969] hover:text-[#3D2D22]'
                }`}
              >
                Колесо{freeWheelReady ? ' •' : ''}
              </button>
            </div>

            {eventsTab === 'daily' && (() => {
              const todayKey = getTodayKey();
              const canClaimToday = lastLoginClaimDate !== todayKey;
              const nextDayNum = (loginStreakDay % 7) + 1;

              return (
              <div className="flex flex-col gap-3">
                {/* 7-Day Playducky Login Gift Calendar */}
                <div className="rounded-2xl bg-gradient-to-b from-[#FFF8E6] to-[#FAF0D6] border-2 border-[#E6C77E] p-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-display font-bold text-xs text-[#6B4A14]">
                      Календар подарунків (7 днів)
                    </span>
                    {canClaimToday ? (
                      <button
                        type="button"
                        onClick={onClaimLoginReward}
                        className="px-2.5 py-1 rounded-lg bg-[#20A362] hover:bg-[#198952] text-white text-[10px] font-bold shadow-[0_2px_0_#156E42] cursor-pointer whitespace-nowrap"
                      >
                        Забрати день {nextDayNum}
                      </button>
                    ) : (
                      <span className="text-[10px] font-bold text-[#20A362]">
                        Сьогодні отримано ✓
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {LOGIN_REWARDS.map((r) => {
                      const claimed = r.day <= loginStreakDay;
                      const isToday = canClaimToday && r.day === nextDayNum;
                      return (
                        <button
                          key={r.day}
                          type="button"
                          disabled={!isToday}
                          onClick={onClaimLoginReward}
                          className={`rounded-xl border p-1 flex flex-col items-center justify-center text-center transition-all ${
                            claimed
                              ? 'bg-[#DCF5E7] border-[#78C99C] text-[#1B7A4B]'
                              : isToday
                                ? 'bg-[#FFFDF8] border-2 border-[#E0A93E] shadow-xs scale-105 cursor-pointer text-[#6B4A14]'
                                : 'bg-[#FFFDF8]/65 border-[#E2D3B5] text-[#8A7562] cursor-default'
                          }`}
                          title={`День ${r.day}: ${r.label}`}
                        >
                          <span className="text-[8px] font-extrabold tabular-nums">
                            Д{r.day}
                          </span>
                          <span className="my-0.5">
                            {claimed ? (
                              <Check className="w-3 h-3 text-[#20A362] stroke-[3]" />
                            ) : r.parcel ? (
                              <Gift className="w-3 h-3 text-[#DB2777]" />
                            ) : r.gems > 0 ? (
                              <Gem className="w-3 h-3 text-[#DB2777] fill-[#F472B6]/45" />
                            ) : r.dice > 0 ? (
                              <Dices className="w-3 h-3 text-[#7C3AED]" />
                            ) : r.coins > 0 ? (
                              <Coins className="w-3 h-3 text-[#D9822B]" />
                            ) : (
                              <Zap className="w-3 h-3 text-[#D9822B] fill-[#F5B727]" />
                            )}
                          </span>
                          <span className="text-[6.5px] font-bold leading-none truncate max-w-full">
                            {r.label.replace(' ', '')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="text-xs text-[#6C5D50]">
                  Виконуйте щоденні завдання, щоб отримати рожеві кристали, кубики удачі, енергію та бонусні подарунки!
                </p>
                {dailyQuests.map((q) => {
                  const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
                  const done = q.progress >= q.target;
                  const canClaim = done && !q.claimed;

                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border-2 p-3.5 flex flex-col gap-2 ${
                        q.claimed
                          ? 'bg-[#F0FAF4] border-[#B6E0C6]'
                          : canClaim
                            ? 'bg-[#FFFDF4] border-[#20A362] shadow-xs'
                            : 'bg-[#FAF5EC] border-[#E4D8C4]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm text-[#3D2D22]">
                          {q.title}
                        </span>
                        <span className="text-xs font-extrabold text-[#6C5D50] tabular-nums">
                          {q.progress}/{q.target}
                        </span>
                      </div>

                      <div className="h-2.5 rounded-full bg-[#E6DBCB] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            done ? 'bg-[#20A362]' : 'bg-[#F0B429]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <div className="flex items-center gap-2.5 text-[11px] font-bold text-[#5B4B3E] tabular-nums">
                          <span className="flex items-center gap-0.5">
                            <Coins className="w-3.5 h-3.5 text-[#D9822B]" />+{q.rewardCoins}
                          </span>
                          <span className="flex items-center gap-0.5 text-[#A61C5E]">
                            <Gem className="w-3 h-3 text-[#DB2777] fill-[#F472B6]/45" />+{q.rewardGems}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <Zap className="w-3 h-3 text-[#D9822B] fill-[#F5B727]" />+{q.rewardEnergy}
                          </span>
                          {q.rewardBonusItem && (
                            <span className="flex items-center gap-0.5 text-[#9A5B13]">
                              <Gift className="w-3 h-3" />+1
                            </span>
                          )}
                        </div>

                        {q.claimed ? (
                          <span className="text-xs font-bold text-[#20A362] inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Готово
                          </span>
                        ) : canClaim ? (
                          <button
                            type="button"
                            onClick={() => onClaimDailyQuest(q.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-[#20A362] hover:bg-[#18844F] text-white text-xs font-bold shadow-[0_2px_0_#156E42] cursor-pointer whitespace-nowrap"
                          >
                            Забрати
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-[#8A7562]">
                            У процесі
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              );
            })()}

            {eventsTab === 'season' && (
              <div className="flex flex-col gap-3">
                {/* Free Piggy Bank ("Скарбничка бонусів") */}
                <div
                  className={`rounded-2xl border-2 p-3 flex items-center justify-between gap-3 transition-all ${
                    piggyReady
                      ? 'bg-gradient-to-r from-[#FFF5F9] via-[#FFE6F2] to-[#FFF4D6] border-[#EC4899] shadow-[0_3px_0_#BE185D]'
                      : 'bg-gradient-to-r from-[#FFF9F2] to-[#FCEFF6] border-[#E8C2D6]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
                        piggyReady
                          ? 'bg-gradient-to-b from-[#F472B6] to-[#DB2777] text-white animate-bounce'
                          : 'bg-[#F8DCEB] text-[#BE185D]'
                      }`}
                    >
                      <PiggyBank className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display font-bold text-xs text-[#6E1D45]">
                          Скарбничка бонусів
                        </span>
                        <span className="text-[10px] font-extrabold text-[#9D174D] tabular-nums">
                          {Math.min(piggyProgress, PIGGY_TARGET)}/{PIGGY_TARGET}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#F1D5E4] overflow-hidden mt-1">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#F472B6] to-[#DB2777] transition-all duration-300"
                          style={{
                            width: `${Math.min(100, Math.round((piggyProgress / PIGGY_TARGET) * 100))}%`,
                          }}
                        />
                      </div>
                      <div className="text-[10px] text-[#7A5468] mt-0.5 leading-tight">
                        +60 мон. · +6 крист. · +30 ен. · +2 🎲
                      </div>
                    </div>
                  </div>
                  {piggyReady ? (
                    <button
                      type="button"
                      onClick={onClaimPiggy}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-b from-[#EC4899] to-[#DB2777] hover:brightness-105 text-white text-xs font-display font-bold shadow-[0_2px_0_#9D174D] cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      Розбити!
                    </button>
                  ) : (
                    <span className="text-[9px] font-bold text-[#9A6A82] shrink-0 text-right leading-tight">
                      Злиття +1
                      <br />
                      Замовл. +3
                    </span>
                  )}
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-[#FCECF5] via-[#FFF6E5] to-[#ECE8FC] border-2 border-[#EAB8D2] p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display font-bold text-sm text-[#6E1D45]">
                      Сезонний пропуск
                    </div>
                    <p className="text-[11px] text-[#7A5468] leading-snug mt-0.5">
                      Кожне злиття дає <strong>+1</strong> бал, замовлення — <strong>+5</strong>!
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#DB2777] text-white font-display font-extrabold text-sm tabular-nums shadow-xs shrink-0">
                    {seasonPoints} ★
                  </span>
                </div>

                <div className="flex flex-col gap-2 max-h-[52vh] overflow-y-auto pr-0.5">
                  {SEASON_TIERS.map((tier) => {
                    const unlocked = seasonPoints >= tier.pointsNeeded;
                    const claimed = claimedSeasonSet.has(tier.tier);
                    const canClaim = unlocked && !claimed;
                    const pct = Math.min(100, Math.round((seasonPoints / tier.pointsNeeded) * 100));

                    return (
                      <div
                        key={tier.tier}
                        className={`rounded-2xl border-2 p-2.5 flex items-center justify-between gap-2.5 ${
                          claimed
                            ? 'bg-[#F0FAF4] border-[#B6E0C6]'
                            : canClaim
                              ? 'bg-[#FFF5FA] border-[#DB2777] shadow-xs'
                              : 'bg-[#FAF5EC] border-[#E4D8C4]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <div
                            className={`w-9 h-9 rounded-xl font-display font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums ${
                              claimed
                                ? 'bg-[#20A362] text-white'
                                : canClaim
                                  ? 'bg-[#DB2777] text-white'
                                  : 'bg-[#E9DFCE] text-[#6E5C4A]'
                            }`}
                          >
                            {tier.tier}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap text-[11px] font-bold text-[#4A392B] tabular-nums">
                              <span className="flex items-center gap-0.5">
                                <Coins className="w-3 h-3 text-[#D9822B]" />+{tier.rewardCoins}
                              </span>
                              <span className="flex items-center gap-0.5 text-[#A61C5E]">
                                <Gem className="w-3 h-3 text-[#DB2777] fill-[#F472B6]/45" />+{tier.rewardGems}
                              </span>
                              <span className="flex items-center gap-0.5">
                                <Zap className="w-3 h-3 text-[#D9822B] fill-[#F5B727]" />+{tier.rewardEnergy}
                              </span>
                              <span className="flex items-center gap-0.5 text-[#5B21B6]">
                                <Dices className="w-3 h-3" />+{tier.rewardDice}
                              </span>
                              {tier.bonusItem && (
                                <span className="flex items-center gap-0.5 text-[#1B7A4B]">
                                  <Gift className="w-3 h-3" />+1
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 mt-1">
                              <div className="h-1.5 flex-1 rounded-full bg-[#E5DACA] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#DB2777] transition-all duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="text-[9px] font-bold text-[#8A7562] tabular-nums shrink-0">
                                {Math.min(seasonPoints, tier.pointsNeeded)}/{tier.pointsNeeded}
                              </span>
                            </div>
                          </div>
                        </div>

                        {claimed ? (
                          <Check className="w-4 h-4 text-[#20A362] shrink-0" />
                        ) : canClaim ? (
                          <button
                            type="button"
                            onClick={() => onClaimSeasonTier(tier.tier)}
                            className="px-2.5 py-1.5 rounded-xl bg-[#DB2777] hover:bg-[#BE185D] text-white text-[11px] font-bold shadow-[0_2px_0_#9D174D] cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            Забрати
                          </button>
                        ) : (
                          <Lock className="w-4 h-4 text-[#A39382] shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {eventsTab === 'roll' && (() => {
              const renderTile = (tileIdx: number) => {
                const tile = ROLL_TILES[tileIdx];
                const isHere = rollPosition === tileIdx;
                return (
                  <div
                    key={tileIdx}
                    className={`relative rounded-xl border-2 flex flex-col items-center justify-center min-h-[54px] p-1 text-center transition-all ${
                      isHere ? 'ring-3 ring-[#7C3AED] scale-105 z-10 shadow-md' : ''
                    }`}
                    style={{
                      backgroundColor: tile.bgColor,
                      borderColor: tile.borderColor,
                      color: tile.textColor,
                    }}
                  >
                    {tile.kind === 'coins' && <Coins className="w-4 h-4 text-[#D9822B]" />}
                    {tile.kind === 'gems' && (
                      <Gem className="w-4 h-4 text-[#DB2777] fill-[#F472B6]/45" />
                    )}
                    {tile.kind === 'energy' && (
                      <Zap className="w-4 h-4 text-[#D9822B] fill-[#F5B727]" />
                    )}
                    {tile.kind === 'stars' && (
                      <Star className="w-4 h-4 text-[#D9822B] fill-[#F5B727]" />
                    )}
                    {tile.kind === 'dice' && <Dices className="w-4 h-4 text-[#6D28D9]" />}
                    {tile.kind === 'parcel' && <Gift className="w-4 h-4 text-[#1B8A5A]" />}
                    <span className="text-[10px] font-extrabold leading-tight mt-0.5 tabular-nums">
                      {tile.label}
                    </span>
                    {isHere && (
                      <span
                        className="absolute -top-2 -right-1.5 w-5 h-5 rounded-full bg-[#7C3AED] text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm ring-2 ring-white"
                        aria-label="Ваша позиція"
                      >
                        ★
                      </span>
                    )}
                  </div>
                );
              };

              return (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6C5D50]">
                    <span>Виконуйте замовлення, щоб отримувати нові кубики (+1 за замовлення)!</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#EFEAFD] text-[#5B21B6] font-extrabold shrink-0 tabular-nums">
                      Кіл: {rollLaps}
                    </span>
                  </div>

                  {/* Classic 4x4 perimeter Roll & Win board */}
                  <div className="grid grid-cols-4 gap-1.5 p-2 rounded-2xl bg-[#F5EDE1] border-2 border-[#DECDB2]">
                    {renderTile(0)}
                    {renderTile(1)}
                    {renderTile(2)}
                    {renderTile(3)}

                    {renderTile(11)}
                    <div className="col-span-2 row-span-2 rounded-2xl bg-[#FFFDF8] border-2 border-[#E3D3BA] flex flex-col items-center justify-center gap-1.5 p-2 text-center shadow-inner">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-b from-[#A78BFA] to-[#7C3AED] text-white flex items-center justify-center font-display font-extrabold text-2xl shadow-[0_3px_0_#5B21B6] ${
                          isRolling ? 'animate-bounce' : ''
                        }`}
                      >
                        {lastDiceValue ?? <Dices className="w-6 h-6" />}
                      </div>

                      {lastRollReward && (
                        <div className="text-[10px] font-extrabold text-[#1B8A5A] leading-tight">
                          {lastRollReward}
                        </div>
                      )}

                      <button
                        type="button"
                        disabled={dice <= 0 || isRolling}
                        onClick={onRollDice}
                        className="px-4 py-1.5 rounded-xl bg-gradient-to-b from-[#8B5CF6] to-[#6D28D9] hover:brightness-105 disabled:opacity-45 text-white font-display font-bold text-xs shadow-[0_2px_0_#4C1D95] transition-all cursor-pointer tabular-nums whitespace-nowrap"
                      >
                        {dice > 0 ? `Кинути (${dice})` : 'Немає кубиків'}
                      </button>
                    </div>
                    {renderTile(4)}

                    {renderTile(10)}
                    {renderTile(5)}

                    {renderTile(9)}
                    {renderTile(8)}
                    {renderTile(7)}
                    {renderTile(6)}
                  </div>
                </div>
              );
            })()}

            {eventsTab === 'wheel' && (() => {
              const sliceAngle = 360 / WHEEL_SLICES.length;
              const radius = 108;
              const cx = 120;
              const cy = 120;

              const polarToCartesian = (r: number, angleDeg: number) => {
                const rad = (angleDeg * Math.PI) / 180;
                return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
              };

              return (
                <div className="flex flex-col items-center gap-3 py-1">
                  <div className="text-center">
                    <div className="font-display font-bold text-sm text-[#6E1D45]">
                      Колесо удачі
                    </div>
                    <p className="text-[11px] text-[#7A5468]">
                      Одне безкоштовне обертання щодня! Додаткові — за рожеві кристали.
                    </p>
                  </div>

                  {/* Pointer + SVG Spinning Wheel */}
                  <div className="relative flex items-center justify-center">
                    {/* Top golden indicator arrow */}
                    <div
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[18px] border-t-[#EAB308] drop-shadow-[0_2px_2px_rgba(61,45,34,0.35)]"
                      aria-hidden="true"
                    />

                    <div
                      className="w-[232px] h-[232px] rounded-full shadow-[0_8px_22px_rgba(92,42,68,0.25)] border-4 border-[#F5B727] bg-[#FFFDF8] p-0.5"
                      style={{
                        transform: `rotate(${wheelRotation}deg)`,
                        transition: isWheelSpinning
                          ? 'transform 3.2s cubic-bezier(0.16, 0.84, 0.22, 1)'
                          : 'none',
                      }}
                    >
                      <svg viewBox="0 0 240 240" className="w-full h-full">
                        {WHEEL_SLICES.map((slice, i) => {
                          const startDeg = i * sliceAngle - 90 - sliceAngle / 2;
                          const endDeg = startDeg + sliceAngle;
                          const p1 = polarToCartesian(radius, startDeg);
                          const p2 = polarToCartesian(radius, endDeg);
                          const pathD = `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${radius} ${radius} 0 0 1 ${p2.x} ${p2.y} Z`;
                          const midDeg = i * sliceAngle;

                          return (
                            <g key={slice.index}>
                              <path
                                d={pathD}
                                fill={slice.bgColor}
                                stroke="#FFFFFF"
                                strokeWidth="2.5"
                              />
                              <g transform={`rotate(${midDeg} ${cx} ${cy})`}>
                                <text
                                  x={cx}
                                  y={48}
                                  textAnchor="middle"
                                  dominantBaseline="middle"
                                  fill={slice.textColor}
                                  fontSize="10.5"
                                  fontWeight="800"
                                  className="font-display select-none"
                                >
                                  {slice.label}
                                </text>
                              </g>
                            </g>
                          );
                        })}
                        <circle
                          cx={cx}
                          cy={cy}
                          r="21"
                          fill="#DB2777"
                          stroke="#FFFDF8"
                          strokeWidth="3.5"
                        />
                        <text
                          x={cx}
                          y={cy + 1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#FFFDF8"
                          fontSize="14"
                        >
                          ★
                        </text>
                      </svg>
                    </div>
                  </div>

                  {lastWheelReward && !isWheelSpinning && (
                    <div className="px-3.5 py-1.5 rounded-full bg-[#EFFAF3] border border-[#96D9B5] text-[#176E44] text-xs font-display font-bold shadow-xs">
                      Випало: {lastWheelReward}!
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-2.5">
                    {freeWheelReady ? (
                      <button
                        type="button"
                        disabled={isWheelSpinning}
                        onClick={() => onSpinWheel(false)}
                        className="px-5 py-2 rounded-xl bg-gradient-to-b from-[#2AD17B] to-[#1A9656] hover:brightness-105 disabled:opacity-50 text-white font-display font-bold text-sm shadow-[0_3px_0_#136E3F] cursor-pointer whitespace-nowrap"
                      >
                        {isWheelSpinning ? 'Крутиться...' : 'Крутити безкоштовно!'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isWheelSpinning || gems < WHEEL_EXTRA_SPIN_GEM_COST}
                        onClick={() => onSpinWheel(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-b from-[#EC4899] to-[#DB2777] hover:brightness-105 disabled:opacity-45 text-white font-display font-bold text-sm shadow-[0_3px_0_#9D174D] cursor-pointer whitespace-nowrap tabular-nums"
                      >
                        {isWheelSpinning ? (
                          'Крутиться...'
                        ) : (
                          <>
                            <span>Ще раз за</span>
                            <Gem className="w-3.5 h-3.5 fill-[#FBCFE8]" />
                            <span>{WHEEL_EXTRA_SPIN_GEM_COST}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ENERGY SHOP */}
        {activeModal === 'energy' && (
          <div>
            <p className="text-sm text-[#6C5D50] mb-4">
              Зараз у вас <strong className="text-[#3D2D22] tabular-nums">{energy}/{maxEnergy}</strong> енергії. Вона відновлюється автоматично (+1 кожні 15 секунд), або ви можете поповнити її миттєво.
            </p>

            {/* Free daily energy gift — zero ads, zero billing */}
            <button
              type="button"
              disabled={dailyFreeEnergyClaimed}
              onClick={onClaimFreeEnergy}
              className={`w-full mb-3 rounded-2xl border-2 p-3.5 flex items-center justify-between transition-colors ${
                dailyFreeEnergyClaimed
                  ? 'border-[#DFD4C2] bg-[#F3EDE3] text-[#8A7562] cursor-default'
                  : 'border-[#20A362] bg-[#EFFAF3] hover:bg-[#E1F5E9] text-[#175B3A] cursor-pointer'
              }`}
            >
              <div className="flex items-center gap-3">
                <Gift className={`w-5 h-5 ${dailyFreeEnergyClaimed ? 'text-[#A0907E]' : 'text-[#20A362]'}`} />
                <div className="text-left">
                  <div className="font-display font-bold text-sm tabular-nums">
                    Щоденний подарунок: +{FREE_DAILY_ENERGY} енергії
                  </div>
                  <div className="text-[11px] opacity-80">
                    {dailyFreeEnergyClaimed ? 'Уже отримано сьогодні' : 'Безкоштовно раз на день'}
                  </div>
                </div>
              </div>
              <span className="text-xs font-extrabold whitespace-nowrap">
                {dailyFreeEnergyClaimed ? 'Отримано' : 'Забрати'}
              </span>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={gems < 5}
                onClick={() => onBuyEnergy(30, 5)}
                className="rounded-2xl border border-[#DED2BE] bg-[#FAF5EC] hover:bg-[#FFF5D9] disabled:opacity-45 disabled:cursor-not-allowed p-4 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 text-[#D9822B] fill-[#F5B727]" />
                  <div className="text-left">
                    <div className="font-display font-bold text-base text-[#3D2D22] tabular-nums">
                      +30 енергії
                    </div>
                    <div className="text-xs text-[#6C5D50]">Швидкий заряд</div>
                  </div>
                </div>
                <span className="flex items-center gap-1 font-bold text-sm text-[#A61C5E] tabular-nums">
                  <Gem className="w-4 h-4 text-[#DB2777] fill-[#F472B6]/45" />5
                </span>
              </button>

              <button
                type="button"
                disabled={gems < 12}
                onClick={() => onBuyEnergy(100, 12)}
                className="rounded-2xl border border-[#DED2BE] bg-[#FAF5EC] hover:bg-[#FFF5D9] disabled:opacity-45 disabled:cursor-not-allowed p-4 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 text-[#D9822B] fill-[#F5B727]" />
                  <div className="text-left">
                    <div className="font-display font-bold text-base text-[#3D2D22] tabular-nums">
                      +100 енергії
                    </div>
                    <div className="text-xs text-[#6C5D50]">Повний запас</div>
                  </div>
                </div>
                <span className="flex items-center gap-1 font-bold text-sm text-[#A61C5E] tabular-nums">
                  <Gem className="w-4 h-4 text-[#DB2777] fill-[#F472B6]/45" />
                  12
                </span>
              </button>
            </div>

            {/* Cozy coin bonus shop row */}
            <div className="mt-4 pt-3.5 border-t border-[#E6DBCB]">
              <h3 className="text-xs font-bold text-[#6C5D50] mb-2">
                Крамниця бонусів за монети
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={coins < 45}
                  onClick={onBuyDiceWithCoins}
                  className="rounded-2xl border border-[#DECDB2] bg-[#F5F0FD] hover:bg-[#ECE2FC] disabled:opacity-45 disabled:cursor-not-allowed p-3 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Dices className="w-5 h-5 text-[#7C3AED]" />
                    <div className="text-left">
                      <div className="font-display font-bold text-sm text-[#3D2D22] tabular-nums">
                        +2 кубики
                      </div>
                      <div className="text-[10px] text-[#6C5D50]">Для «Кубика удачі»</div>
                    </div>
                  </div>
                  <span className="flex items-center gap-0.5 font-bold text-xs text-[#8E5718] tabular-nums">
                    <Coins className="w-3.5 h-3.5 text-[#D9822B]" />45
                  </span>
                </button>

                <button
                  type="button"
                  disabled={coins < 60}
                  onClick={onBuyParcelWithCoins}
                  className="rounded-2xl border border-[#DECDB2] bg-[#EFFAF3] hover:bg-[#E1F5E9] disabled:opacity-45 disabled:cursor-not-allowed p-3 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Gift className="w-5 h-5 text-[#20A362]" />
                    <div className="text-left">
                      <div className="font-display font-bold text-sm text-[#3D2D22]">
                        Скринька сюрпризів
                      </div>
                      <div className="text-[10px] text-[#6C5D50]">Енергія + подарунок</div>
                    </div>
                  </div>
                  <span className="flex items-center gap-0.5 font-bold text-xs text-[#8E5718] tabular-nums">
                    <Coins className="w-3.5 h-3.5 text-[#D9822B]" />60
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LEVEL UP */}
        {activeModal === 'levelup' && (
          <div className="text-center py-2">
            <div className="w-20 h-20 rounded-full bg-[#E9F3FB] mx-auto flex items-center justify-center mb-3">
              <span className="font-display font-extrabold text-3xl text-[#2C7BB6] tabular-nums">
                {level}
              </span>
            </div>
            <p className="text-sm text-[#6C5D50] max-w-[34ch] mx-auto">
              Ви досягли нового рівня майстерності! Отримайте бонусну енергію, монети та кристали.
            </p>
            {newlyUnlockedGenIds.length > 0 && (
              <div className="mt-4 flex flex-col gap-2 items-center">
                {newlyUnlockedGenIds.map((gid) => {
                  const genDef = GENERATORS[gid];
                  if (!genDef) return null;
                  return (
                    <div
                      key={gid}
                      className="rounded-2xl border-2 px-3.5 py-2 inline-flex items-center gap-2.5 shadow-xs"
                      style={{
                        backgroundColor: genDef.bgTint,
                        borderColor: `${genDef.accent}55`,
                      }}
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#FFFDF8] p-0.5 shadow-xs shrink-0">
                        <ItemArtwork kind="genPart" chainId={genDef.chainId} level={1} />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] font-extrabold uppercase tracking-wide text-[#2563EB]">
                          Нові деталі!
                        </div>
                        <div className="font-display font-bold text-sm text-[#3D2D22] leading-tight">
                          Почніть збірку: {genDef.name}
                        </div>
                        <div className="text-[10px] font-semibold text-[#6C5D50]">
                          Збирайте деталі Ч.1 → Ч.2 → Ч.3
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            {(() => {
              const nextGen = Object.values(GENERATORS)
                .filter((g) => g.unlockLevel > level)
                .sort((a, b) => a.unlockLevel - b.unlockLevel)[0];
              if (!nextGen) return null;
              return (
                <div className="mt-3 text-xs font-semibold text-[#8A7562]">
                  Наступний генератор — «{nextGen.name}» на рівні {nextGen.unlockLevel}
                </div>
              );
            })()}
            <div className="flex items-center justify-center gap-5 mt-5 font-bold text-sm text-[#3D2D22] tabular-nums">
              <span className="flex items-center gap-1">
                <Zap className="w-4 h-4 text-[#D9822B] fill-[#F5B727]" />+35
              </span>
              <span className="flex items-center gap-1">
                <Coins className="w-4 h-4 text-[#D9822B]" />+{level * 20}
              </span>
              <span className="flex items-center gap-1 text-[#A61C5E]">
                <Gem className="w-4 h-4 text-[#DB2777] fill-[#F472B6]/45" />+3
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-8 py-2.5 rounded-xl bg-[#1B8A5A] hover:bg-[#16734B] text-white font-display font-bold text-sm cursor-pointer"
            >
              Чудово!
            </button>
          </div>
        )}

        {/* ADVENTURE CHAPTERS & STORYBOOK BACKDROPS */}
        {activeModal === 'town' && (
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EADE]">
              <button
                type="button"
                onClick={() => setTownTab('story')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  townTab === 'story'
                    ? 'bg-[#FFFDF8] text-[#3D2D22] shadow-xs'
                    : 'text-[#756250] hover:text-[#3D2D22]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D9822B]" />
                Сюжет
              </button>
              <button
                type="button"
                onClick={() => setTownTab('themes')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  townTab === 'themes'
                    ? 'bg-[#FFFDF8] text-[#3D2D22] shadow-xs'
                    : 'text-[#756250] hover:text-[#3D2D22]'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#1B8A5A]" />
                Фони ({BACKDROPS.filter((b) => isBackdropUnlocked(b.id, gameState)).length}/{BACKDROPS.length})
              </button>
            </div>

            {townTab === 'themes' ? (
              <div className="grid grid-cols-2 gap-2.5">
                {BACKDROPS.map((bg) => {
                  const unlocked = isBackdropUnlocked(bg.id, gameState);
                  const active = selectedBackdrop === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onSelectBackdrop(bg.id)}
                      className={`group rounded-2xl overflow-hidden border-2 text-left transition-all ${
                        active
                          ? 'border-[#20A362] shadow-md ring-2 ring-[#20A362]/30 cursor-default'
                          : unlocked
                            ? 'border-[#DECDB2] hover:border-[#20A362] cursor-pointer'
                            : 'border-[#E0D6C7] opacity-70 cursor-not-allowed'
                      }`}
                    >
                      <div className="relative h-24 w-full overflow-hidden">
                        <img
                          src={bg.imageUrl}
                          alt={bg.title}
                          className={`w-full h-full object-cover transition-transform duration-300 ${
                            unlocked ? 'group-hover:scale-105' : 'grayscale-[0.6] brightness-90'
                          }`}
                        />
                        {active && (
                          <span className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-[#20A362] text-white text-[9px] font-extrabold shadow-xs flex items-center gap-0.5">
                            <Check className="w-2.5 h-2.5 stroke-[3]" /> Активно
                          </span>
                        )}
                        {!unlocked && (
                          <span className="absolute inset-0 flex items-center justify-center bg-[#2F261F]/35">
                            <span className="w-8 h-8 rounded-full bg-[#FFFDF8]/95 text-[#5B4B3E] flex items-center justify-center shadow-sm">
                              <Lock className="w-4 h-4" />
                            </span>
                          </span>
                        )}
                      </div>
                      <div className="p-2.5 bg-[#FFFDF8]">
                        <div className="font-display font-bold text-xs text-[#3D2D22] leading-tight">
                          {bg.title}
                        </div>
                        <div className="text-[10px] text-[#756250] mt-0.5 leading-snug">
                          {unlocked ? bg.description : bg.unlockLabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
            <>
            {/* Free Playducky Star Chest Milestone */}
            {(() => {
              const ready = starChestProgress >= STAR_CHEST_TARGET;
              const pct = Math.min(100, Math.round((starChestProgress / STAR_CHEST_TARGET) * 100));
              return (
                <div
                  className={`rounded-2xl border-2 p-3 flex items-center justify-between gap-3 ${
                    ready
                      ? 'bg-gradient-to-r from-[#FFF8DC] via-[#FFE89C] to-[#FFF4D1] border-[#E09B1F] shadow-[0_3px_0_#B5760D]'
                      : 'bg-gradient-to-r from-[#FFF9E8] to-[#F7EFE0] border-[#E6C77E]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
                        ready
                          ? 'bg-gradient-to-b from-[#F59E0B] to-[#D97706] text-white animate-gift-wiggle'
                          : 'bg-[#F8E7BA] text-[#A66A14]'
                      }`}
                    >
                      <Gift className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display font-bold text-xs text-[#6B460E]">
                          Зіркова скриня
                        </span>
                        <span className="text-[10px] font-extrabold text-[#8F5919] tabular-nums">
                          {Math.min(starChestProgress, STAR_CHEST_TARGET)}/{STAR_CHEST_TARGET} ★
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#EAD9AE] overflow-hidden mt-1">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-[#7A5B25] mt-0.5 leading-tight">
                        +50 мон. · +5 крист. · +25 ен. · +1 🎲 · подарунок
                      </div>
                    </div>
                  </div>
                  {ready && (
                    <button
                      type="button"
                      onClick={onClaimStarChest}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-b from-[#2AD17B] to-[#1A9656] hover:brightness-105 text-white text-xs font-display font-bold shadow-[0_2px_0_#136E3F] cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      Відкрити!
                    </button>
                  )}
                </div>
              );
            })()}

            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FFF6E0] border border-[#E7C97D] px-3.5 py-2.5">
              <p className="text-xs text-[#6C5221] leading-snug">
                Виконуйте замовлення містян, щоб отримувати <strong>зірки пригоди</strong> та відкривати нові сцени!
              </p>
              <span className="flex items-center gap-1 font-display font-extrabold text-sm text-[#8F5919] shrink-0 tabular-nums">
                <Star className="w-4 h-4 fill-[#F5B727] text-[#D9822B]" />
                {stars}
              </span>
            </div>

            {[1, 2, 3, 4].map((chapterNum) => {
              const chTasks = townTasks.filter((t) => t.chapter === chapterNum);
              if (chTasks.length === 0) return null;
              const chDone = chTasks.filter((t) => t.completed).length;
              const firstIncompleteIdx = townTasks.findIndex((t) => !t.completed);
              const chapterTitle =
                chapterNum === 1
                  ? 'Глава 1 · Світанок у містечку'
                  : chapterNum === 2
                    ? 'Глава 2 · Велике свято'
                    : chapterNum === 3
                      ? 'Глава 3 · Морська гавань і алхімія'
                      : 'Глава 4 · Зоряна обсерваторія';
              const postcardBg =
                chapterNum === 1
                  ? BACKDROPS.find((b) => b.id === 'meadow')?.imageUrl
                  : chapterNum === 2
                    ? BACKDROPS.find((b) => b.id === 'evening')?.imageUrl
                    : chapterNum === 3
                      ? BACKDROPS.find((b) => b.id === 'workshop')?.imageUrl
                      : BACKDROPS.find((b) => b.id === 'winter')?.imageUrl;

              return (
                <div key={chapterNum} className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-sm text-[#3D2D22]">
                      {chapterTitle}
                    </h3>
                    <span className="text-xs font-bold text-[#8A7562] tabular-nums">
                      {chDone}/{chTasks.length}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E6DBCB] overflow-hidden mb-0.5">
                    <div
                      className="h-full rounded-full bg-[#F5B727] transition-all duration-300"
                      style={{ width: `${Math.round((chDone / chTasks.length) * 100)}%` }}
                    />
                  </div>

                  {/* Playducky-style 4-piece Episode Postcard Reveal */}
                  {postcardBg && (
                    <div className="relative h-24 w-full rounded-2xl overflow-hidden border-2 border-[#DECDB2] shadow-xs">
                      <img
                        src={postcardBg}
                        alt={chapterTitle}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                        {chTasks.slice(0, 4).map((t) => (
                          <div
                            key={t.id}
                            className={`flex items-center justify-center border border-white/35 transition-all duration-500 ${
                              t.completed
                                ? 'bg-transparent'
                                : 'bg-[#3D2D22]/45 backdrop-blur-[5px]'
                            }`}
                          >
                            {!t.completed && (
                              <Star className="w-4 h-4 text-[#FFE184]/90 fill-[#F5B727]/60 drop-shadow-xs" />
                            )}
                          </div>
                        ))}
                      </div>
                      {chDone === chTasks.length && (
                        <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-full bg-[#20A362] text-white text-[9px] font-extrabold shadow-xs">
                          Листівку зібрано!
                        </span>
                      )}
                    </div>
                  )}

                  {chTasks.map((task) => {
                    const globalIdx = townTasks.findIndex((t) => t.id === task.id);
                    const isCurrent = globalIdx === firstIncompleteIdx;
                    const canAfford = stars >= task.cost;

                    return (
                      <div
                        key={task.id}
                        className={`rounded-xl border p-3 flex items-center justify-between gap-3 ${
                          task.completed
                            ? 'bg-[#F0FAF4] border-[#B6E0C6]'
                            : isCurrent
                              ? 'bg-[#FFFDF8] border-[#E0A93E] shadow-xs'
                              : 'bg-[#F4EEE3]/75 border-[#E2D6C3] opacity-70'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-sm font-bold text-[#3D2D22]">
                            <span>{task.title}</span>
                            {task.completed && <Check className="w-4 h-4 text-[#20A362]" />}
                          </div>
                          <p className="text-xs text-[#6C5D50] mt-0.5 leading-snug">
                            {task.completed ? task.storyNote : task.description}
                          </p>
                          <div className="flex items-center gap-2.5 mt-1 text-[11px] font-bold text-[#6C5D50] tabular-nums">
                            <span className="flex items-center gap-0.5 text-[#A61C5E]">
                              <Gem className="w-3 h-3 text-[#DB2777] fill-[#F472B6]/45" />+{task.rewardGems}
                            </span>
                            <span className="flex items-center gap-0.5">
                              <Zap className="w-3 h-3 text-[#D9822B] fill-[#F5B727]" />+{task.rewardEnergy}
                            </span>
                          </div>
                        </div>

                        {task.completed ? (
                          <span className="text-xs font-bold text-[#20A362] whitespace-nowrap shrink-0">
                            Готово
                          </span>
                        ) : isCurrent ? (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onCompleteTownTask(task.id)}
                            className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                              canAfford
                                ? 'bg-[#E5A320] hover:bg-[#CC8E16] text-[#3E270B] cursor-pointer shadow-[0_2px_0_#A67210]'
                                : 'bg-[#E6DCCB] text-[#8F8070] cursor-not-allowed'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5 fill-current" />
                            {task.cost}
                          </button>
                        ) : (
                          <Lock className="w-4 h-4 text-[#9C8B7A] shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            </>
            )}
          </div>
        )}

        {/* ITEM CHAIN & SPAWNER INFO */}
        {activeModal === 'itemInfo' && infoTarget && (() => {
          const chain = CHAINS[infoTarget.chainId];
          const genKey = `gen_${infoTarget.chainId}` as GeneratorId;
          const genDef = genKey in GENERATORS ? GENERATORS[genKey] : null;
          const genOnBoard = board.find(
            (c) => c && c.kind === 'generator' && c.chainId === infoTarget.chainId
          );
          const itemDef =
            infoTarget.kind === 'generator' || infoTarget.kind === 'genPart'
              ? null
              : getItemDef(infoTarget.chainId, infoTarget.level);

          if (infoTarget.kind === 'genPart' && genDef) {
            return (
              <div className="flex flex-col gap-4">
                <div
                  className="rounded-2xl border border-[#BFD8F5] p-3.5 flex items-center gap-3.5 bg-[#EEF6FF]"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#FFFDF8] shadow-sm border border-[#BFD8F5] flex items-center justify-center shrink-0 p-1">
                    <ItemArtwork
                      kind="genPart"
                      chainId={infoTarget.chainId}
                      level={infoTarget.level}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-lg text-[#1E3A8A] leading-tight">
                      {getGenPartName(infoTarget.chainId, infoTarget.level)}
                    </h3>
                    <div className="text-xs font-semibold text-[#5A7596] mt-0.5 tabular-nums">
                      Частина {infoTarget.level}/{MAX_GEN_PART_LEVEL} · {genDef.name}
                    </div>
                    <p className="text-xs text-[#4C6482] mt-1 leading-snug">
                      Зливайте 2 однакові деталі, щоб зібрати активний генератор!
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#6C5D50] mb-2">
                    Схема складання генератора
                  </h4>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3].map((lvl) => {
                      const isCurrent = infoTarget.level === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() =>
                            onChangeInfoTarget({
                              kind: 'genPart',
                              chainId: infoTarget.chainId,
                              level: lvl,
                            })
                          }
                          className={`relative rounded-xl border-2 p-2 flex flex-col items-center text-center transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-[#DBEAFE] border-[#2563EB] shadow-sm'
                              : 'bg-[#F4F9FF] hover:bg-[#E5F1FF] border-[#BFD8F5]'
                          }`}
                        >
                          <div className="w-11 h-11 flex items-center justify-center">
                            <ItemArtwork
                              kind="genPart"
                              chainId={infoTarget.chainId}
                              level={lvl}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-[#1E3A8A] leading-tight mt-1">
                            Частина {lvl}
                          </span>
                          <ChevronRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#93C5FD] pointer-events-none z-10" />
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() =>
                        onChangeInfoTarget({
                          kind: 'generator',
                          chainId: infoTarget.chainId,
                          level: 1,
                        })
                      }
                      className="rounded-xl border-2 border-[#EAB308] bg-gradient-to-b from-[#FFFBEB] to-[#FDE68A] p-2 flex flex-col items-center text-center cursor-pointer shadow-sm"
                    >
                      <div className="w-11 h-11 flex items-center justify-center">
                        <ItemArtwork
                          kind="generator"
                          chainId={infoTarget.chainId}
                          level={1}
                        />
                      </div>
                      <span className="text-[10px] font-extrabold text-[#713F12] leading-tight mt-1">
                        Генератор!
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div className="flex flex-col gap-4">
              {/* Selected item hero banner */}
              <div
                className="rounded-2xl border border-[#E4D8C4] p-3.5 flex items-center gap-3.5"
                style={{ backgroundColor: chain.bgTint }}
              >
                <div className="w-16 h-16 rounded-2xl bg-[#FFFDF8] shadow-sm border border-[#E5DAC6] flex items-center justify-center shrink-0 p-1">
                  <ItemArtwork
                    kind={infoTarget.kind}
                    chainId={infoTarget.chainId}
                    level={infoTarget.level}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-lg text-[#3D2D22] leading-tight">
                    {infoTarget.kind === 'generator' ? genDef?.name : itemDef?.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#6C5D50] mt-0.5 tabular-nums">
                    {infoTarget.kind === 'generator'
                      ? `Генератор · ${chain.title}`
                      : `${chain.title} · Рівень ${infoTarget.level} з ${chain.items.length}`}
                  </div>
                  {infoTarget.kind === 'generator' && genDef && (
                    <p className="text-xs text-[#6C5D50] mt-1">{genDef.description}</p>
                  )}
                  {infoTarget.kind === 'item' && itemDef && (
                    <div className="flex items-center gap-1 mt-1 text-xs font-bold text-[#8E5718] tabular-nums">
                      <Coins className="w-3.5 h-3.5 text-[#D9822B]" />
                      Продаж: {itemDef.sellValue} монет
                    </div>
                  )}
                </div>
              </div>

              {/* Active citizen greeting if an order requests this item */}
              {infoTarget.kind === 'item' && (() => {
                const matchingOrder = orders.find((o) =>
                  o.requirements.some(
                    (r) => r.chainId === infoTarget.chainId && r.level === infoTarget.level
                  )
                );
                if (!matchingOrder) return null;
                const citizen = CITIZENS[matchingOrder.citizenId];
                return (
                  <div className="rounded-2xl bg-[#FFF6FB] border border-[#F0C4DC] px-3 py-2 flex items-center gap-2.5">
                    <CitizenAvatar citizenId={matchingOrder.citizenId} size="sm" className="!w-8 !h-8 shrink-0" />
                    <div className="min-w-0 text-xs leading-snug text-[#5B3548]">
                      <span className="font-display font-bold text-[#9D174D]">{citizen.name}: </span>
                      «{matchingOrder.greeting}»
                    </div>
                  </div>
                );
              })()}

              {/* Generator weighted multi-chain drop probabilities */}
              {genDef && infoTarget.kind === 'generator' && (() => {
                const effectiveLevel =
                  genOnBoard && !genOnBoard.locked ? genOnBoard.level : infoTarget.level;
                const dropTable = getGeneratorDropTable(genDef.id, effectiveLevel);
                return (
                  <div className="rounded-2xl bg-[#FAF5EC] border border-[#E2D5C0] p-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="text-xs font-extrabold text-[#543F2F]">
                        Ймовірність випадіння лінійок
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFFDF8] border border-[#DFD1B8] text-[#7A614B] tabular-nums">
                        ★{effectiveLevel}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {dropTable.map((entry) => {
                        const targetChain = CHAINS[entry.chainId];
                        const isRare = entry.rarity === 'rare';
                        const isSecondary = entry.rarity === 'secondary';
                        const badgeLabel = isRare
                          ? 'Рідкісна'
                          : isSecondary
                            ? 'Додаткова'
                            : 'Основна';
                        const barColor = isRare
                          ? 'bg-gradient-to-r from-[#EC4899] to-[#DB2777]'
                          : isSecondary
                            ? 'bg-gradient-to-r from-[#3B82F6] to-[#2563EB]'
                            : 'bg-gradient-to-r from-[#F59E0B] to-[#D97706]';
                        const tagStyle = isRare
                          ? 'bg-[#FCE7F3] text-[#9D174D] border-[#F472B6]'
                          : isSecondary
                            ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#93C5FD]'
                            : 'bg-[#FEF3C7] text-[#92400E] border-[#FBBF24]';
                        return (
                          <button
                            key={entry.chainId}
                            type="button"
                            onClick={() =>
                              onChangeInfoTarget({
                                kind: 'item',
                                chainId: entry.chainId,
                                level: 1,
                              })
                            }
                            className="w-full rounded-xl bg-[#FFFDF8] hover:bg-[#FFF9ED] border border-[#E6DAC6] p-2 flex items-center gap-2.5 text-left transition-colors cursor-pointer"
                          >
                            <div
                              className="w-10 h-10 rounded-lg border border-[#E5DAC6] flex items-center justify-center shrink-0 p-0.5"
                              style={{ backgroundColor: targetChain.bgTint }}
                            >
                              <ItemArtwork kind="item" chainId={entry.chainId} level={1} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="font-display font-bold text-xs text-[#3D2D22] truncate">
                                  {targetChain.title}
                                </span>
                                <span
                                  className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full border shrink-0 ${tagStyle}`}
                                >
                                  {badgeLabel}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex-1 h-2 rounded-full bg-[#EDE3D2] overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${barColor}`}
                                    style={{ width: `${entry.percent}%` }}
                                  />
                                </div>
                                <span className="text-[11px] font-extrabold text-[#4A3728] tabular-nums w-8 text-right shrink-0">
                                  {entry.percent}%
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Spawner source card */}
              {genDef && infoTarget.kind === 'item' && (() => {
                const secondarySources = getSecondarySourcesForChain(genDef.chainId);
                return (
                  <div className="flex flex-col gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-[#6C5D50] mb-1.5">
                        Випадає з генератора
                      </h4>
                      <div className="rounded-xl bg-[#FAF5EC] border border-[#E2D5C0] p-2.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-12 h-12 rounded-xl bg-[#FFFDF8] border border-[#E5DAC6] flex items-center justify-center shrink-0 p-0.5">
                            <ItemArtwork kind="generator" chainId={genDef.chainId} level={1} />
                          </div>
                          <div className="min-w-0">
                            <div className="font-display font-bold text-sm text-[#3D2D22] truncate">
                              {genDef.name}
                            </div>
                            <div className="text-xs text-[#6C5D50] truncate">
                              {genOnBoard
                                ? genOnBoard.locked
                                  ? `Відкриється на ${genDef.unlockLevel}-му рівні`
                                  : 'Вже є на ігровій дошці'
                                : 'Немає на дошці'}
                            </div>
                          </div>
                        </div>

                        {genOnBoard && !genOnBoard.locked && (
                          <button
                            type="button"
                            onClick={() => {
                              onFocusGenerator(genDef.chainId);
                              onClose();
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#20A362] hover:bg-[#198952] text-white text-xs font-bold shadow-[0_2px_0_#156E42] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                          >
                            <Search className="w-3.5 h-3.5" />
                            Показати
                          </button>
                        )}
                      </div>
                    </div>

                    {secondarySources.length > 0 && (
                      <div>
                        <h4 className="text-[11px] font-bold text-[#7A6857] mb-1">
                          Також може випасти з
                        </h4>
                        <div className="flex flex-col gap-1.5">
                          {secondarySources.map((src) => {
                            const srcGen = GENERATORS[src.genId];
                            const srcOnBoard = board.find(
                              (c) =>
                                c &&
                                c.kind === 'generator' &&
                                c.chainId === srcGen.chainId &&
                                !c.locked
                            );
                            const srcPct =
                              getGeneratorDropTable(src.genId, srcOnBoard?.level ?? 1).find(
                                (e) => e.chainId === infoTarget.chainId
                              )?.percent ?? src.percent;
                            const isRare = src.rarity === 'rare';
                            return (
                              <div
                                key={src.genId}
                                className={`rounded-xl border px-2.5 py-1.5 flex items-center justify-between gap-2 ${
                                  isRare
                                    ? 'bg-[#FDF2F8] border-[#F9A8D4]'
                                    : 'bg-[#EFF6FF] border-[#BFDBFE]'
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="w-8 h-8 rounded-lg bg-[#FFFDF8] border border-[#E5DAC6] flex items-center justify-center shrink-0 p-0.5">
                                    <ItemArtwork
                                      kind="generator"
                                      chainId={srcGen.chainId}
                                      level={1}
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-display font-bold text-xs text-[#3D2D22] truncate">
                                      {srcGen.name}
                                    </div>
                                    <span
                                      className={`text-[9px] font-extrabold tabular-nums ${
                                        isRare ? 'text-[#BE185D]' : 'text-[#1D4ED8]'
                                      }`}
                                    >
                                      {isRare ? 'Рідкісний шанс' : 'Додатковий шанс'} · {srcPct}%
                                    </span>
                                  </div>
                                </div>
                                {srcOnBoard && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onFocusGenerator(srcGen.chainId);
                                      onClose();
                                    }}
                                    className="px-2 py-1 rounded-lg bg-[#20A362] hover:bg-[#198952] text-white text-[10px] font-bold cursor-pointer shrink-0"
                                  >
                                    Показати
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {infoTarget.kind === 'bonus' && (
                <div className="rounded-xl bg-[#FAF5EC] border border-[#E2D5C0] px-3 py-2 text-xs text-[#6C5D50]">
                  Бонусний предмет — випадає під час злиття предметів високого рівня та за виконання завдань.
                </div>
              )}

              {/* Full sequence progression */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-xs font-bold text-[#6C5D50]">
                    Послідовність предметів ({chain.items.length})
                  </h4>
                  {chain.kind === 'item' && (
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full border ${
                        chain.items.length >= 12
                          ? 'bg-[#FEF3C7] border-[#FBBF24] text-[#92400E]'
                          : 'bg-[#FCE7F3] border-[#F472B6] text-[#9D174D]'
                      }`}
                    >
                      {chain.items.length >= 12 ? 'Основна · 12 рів.' : 'Рідкісна · 8 рів.'}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {chain.items.map((def, idx) => {
                    const isCurrent =
                      infoTarget.kind !== 'generator' && infoTarget.level === def.level;
                    return (
                      <button
                        key={def.level}
                        type="button"
                        onClick={() =>
                          onChangeInfoTarget({
                            kind: chain.kind === 'bonus' ? 'bonus' : 'item',
                            chainId: infoTarget.chainId,
                            level: def.level,
                          })
                        }
                        className={`relative rounded-xl border-2 p-2 flex flex-col items-center text-center transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-[#EAF9F0] border-[#20A362] shadow-sm'
                            : 'bg-[#FAF5EC] hover:bg-[#F2E9DB] border-[#E4D8C4]'
                        }`}
                      >
                        <div className="w-11 h-11 flex items-center justify-center">
                          <ItemArtwork
                            kind={chain.kind === 'bonus' ? 'bonus' : 'item'}
                            chainId={infoTarget.chainId}
                            level={def.level}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-[#3D2D22] leading-tight mt-1">
                          {def.name}
                        </span>
                        <span
                          className={`text-[9px] font-extrabold tabular-nums mt-0.5 ${
                            isCurrent ? 'text-[#20A362]' : 'text-[#8A7562]'
                          }`}
                        >
                          Рів. {def.level}
                        </span>
                        {idx < chain.items.length - 1 && (idx + 1) % 4 !== 0 && (
                          <ChevronRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BFA98B] pointer-events-none z-10" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {/* RESET CONFIRM */}
        {activeModal === 'reset' && (
          <div>
            <p className="text-sm text-[#6C5D50] leading-relaxed">
              Весь поточний прогрес, дошка, монети та відновлені об’єкти площі будуть скинуті. Цю дію неможливо скасувати.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2.5 mt-5">
              {onReplayTutorial && (
                <button
                  type="button"
                  onClick={() => {
                    onReplayTutorial();
                    onClose();
                  }}
                  className="mr-auto px-3.5 py-2 rounded-xl bg-[#EEF6FF] hover:bg-[#DCEBFF] border border-[#BFD8F5] text-[#1E3A8A] text-sm font-bold cursor-pointer"
                >
                  Пройти навчання
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#F4EDE0] hover:bg-[#EAE0CE] text-[#3D2D22] text-sm font-bold cursor-pointer"
              >
                Скасувати
              </button>
              <button
                type="button"
                onClick={onConfirmReset}
                className="px-4 py-2 rounded-xl bg-[#C94452] hover:bg-[#B03542] text-white text-sm font-bold cursor-pointer"
              >
                Скинути гру
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
