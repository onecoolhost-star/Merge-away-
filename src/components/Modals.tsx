import { useState } from 'react';
import { Check, ChevronRight, Coins, Gem, Gift, Lock, Plus, Search, Star, X, Zap } from 'lucide-react';
import {
  CHAINS,
  FREE_DAILY_ENERGY,
  GENERATORS,
  MAX_STORAGE_CAPACITY,
  STICKERS,
  getItemDef,
  getStorageExpandCost,
  isStickerUnlocked,
} from '../game/catalog';
import { discoveryKey } from '../game/engine';
import {
  ActiveModal,
  BoardItem,
  ChainId,
  DailyQuest,
  GeneratorId,
  InfoTarget,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F261F]/45 backdrop-blur-xs">
      <div className="w-full max-w-[460px] rounded-[26px] bg-[#FFFDF8] border border-[#DED2BE] p-6 sm:p-8 shadow-[0_24px_60px_rgba(47,38,31,0.3)] text-center">
        <div className="flex items-center justify-center -space-x-3 mb-4">
          <CitizenAvatar citizenId="baker" size="md" className="ring-white" />
          <CitizenAvatar citizenId="gardener" size="lg" className="ring-white z-10" />
          <CitizenAvatar citizenId="carpenter" size="md" className="ring-white" />
        </div>

        <h1 className="font-display font-bold text-3xl text-[#3D2D22] tracking-tight">
          Майстерня Злиття
        </h1>
        <p className="text-sm text-[#6C5D50] mt-2 leading-relaxed max-w-[38ch] mx-auto">
          Збирайте 8 ланцюжків предметів, виконуйте замовлення за зірки, відкривайте глави пригоди, щоденні виклики та альбом наклейок.
        </p>

        <div className="grid grid-cols-3 gap-2.5 mt-5 pt-5 border-t border-[#EAE0CE] text-xs font-semibold text-[#5B4B3E]">
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-11 h-11 rounded-xl bg-[#FBF0E4] p-1.5">
              <ItemArtwork kind="generator" chainId="bakery" level={1} />
            </div>
            <span>Натисніть генератор</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-11 h-11 rounded-xl bg-[#E9F5EE] p-1.5">
              <ItemArtwork kind="item" chainId="garden" level={5} />
            </div>
            <span>Зливайте однакові</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-11 h-11 rounded-xl bg-[#FDF5E1] p-1.5">
              <ItemArtwork kind="bonus" chainId="coin" level={3} />
            </div>
            <span>Здавайте замовлення</span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 mt-6">
          <button
            type="button"
            onClick={() => onStart(false)}
            className="w-full py-3 rounded-xl bg-[#1B8A5A] hover:bg-[#16734B] text-white font-display font-bold text-base transition-colors cursor-pointer shadow-sm"
          >
            {hasSave ? 'Продовжити гру' : 'Почати гру'}
          </button>
          {hasSave && (
            <button
              type="button"
              onClick={() => onStart(true)}
              className="w-full py-2.5 rounded-xl bg-[#F4EDE0] hover:bg-[#EAE0CE] text-[#5B4B3E] font-bold text-sm transition-colors cursor-pointer"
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
  infoTarget: InfoTarget | null;
  newlyUnlockedGenIds: GeneratorId[];
  board: (BoardItem | null)[];
  onClose: () => void;
  onRetrieveFromStorage: (slotIndex: number) => void;
  onExpandStorage: () => void;
  onClaimDiscovery: (chainId: ChainId, level: number) => void;
  onClaimSticker: (stickerId: string) => void;
  onClaimDailyQuest: (questId: string) => void;
  onClaimFreeEnergy: () => void;
  onBuyEnergy: (amount: number, gemCost: number) => void;
  onCompleteTownTask: (taskId: string) => void;
  onChangeInfoTarget: (target: InfoTarget) => void;
  onFocusGenerator: (chainId: ChainId) => void;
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
  infoTarget,
  newlyUnlockedGenIds,
  board,
  onClose,
  onRetrieveFromStorage,
  onExpandStorage,
  onClaimDiscovery,
  onClaimSticker,
  onClaimDailyQuest,
  onClaimFreeEnergy,
  onBuyEnergy,
  onCompleteTownTask,
  onChangeInfoTarget,
  onFocusGenerator,
  onConfirmReset,
}: GameModalsProps) {
  const [collectionTab, setCollectionTab] = useState<'chains' | 'stickers'>('chains');

  if (activeModal === 'none') return null;

  const discoveredSet = new Set(discovered);
  const claimedSet = new Set(claimedDiscoveries);
  const claimedStickerSet = new Set(claimedStickers);
  const expandCost = getStorageExpandCost(storageCapacity);

  const claimableChainsCount = discovered.filter((k) => !claimedSet.has(k)).length;
  const claimableStickersCount = STICKERS.filter(
    (s) => isStickerUnlocked(s.id, gameState) && !claimedStickerSet.has(s.id)
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F261F]/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] max-h-[85vh] overflow-y-auto rounded-[24px] bg-[#FFFDF8] border border-[#DED2BE] p-5 sm:p-6 shadow-[0_24px_60px_rgba(47,38,31,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="font-display font-bold text-xl text-[#3D2D22]">
            {activeModal === 'storage' && 'Комора'}
            {activeModal === 'collection' && 'Книга та наклейки'}
            {activeModal === 'daily' && 'Щоденні виклики'}
            {activeModal === 'energy' && 'Поповнення енергії'}
            {activeModal === 'town' && 'Глави пригоди'}
            {activeModal === 'itemInfo' &&
              (infoTarget?.kind === 'generator'
                ? 'Інформація про генератор'
                : 'Ланцюжок злиття')}
            {activeModal === 'reset' && 'Почати нову гру?'}
            {activeModal === 'levelup' && `Вітаємо! Рівень ${level}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-[#F4EDE0] hover:bg-[#EAE0CE] flex items-center justify-center text-[#5B4B3E] cursor-pointer"
            aria-label="Закрити"
          >
            <X className="w-4 h-4" />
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
                          {def.name}
                        </span>
                        <span className="text-[10px] font-semibold text-[#8A7562] tabular-nums">
                          Рів. {item.level}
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
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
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
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  collectionTab === 'stickers'
                    ? 'bg-[#FFFDF8] text-[#3D2D22] shadow-xs'
                    : 'text-[#756250] hover:text-[#3D2D22]'
                }`}
              >
                Наклейки{claimableStickersCount > 0 ? ` (+${claimableStickersCount})` : ''}
              </button>
            </div>

            {collectionTab === 'stickers' ? (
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
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="font-display font-bold text-sm text-[#3D2D22]">
                      {chain.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#8A7562] tabular-nums">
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
                            <span className="absolute -top-1.5 -right-1.5 flex items-center gap-0.5 rounded-full bg-[#2C7BB6] text-white px-1.5 py-0.5 text-[9px] font-extrabold shadow-xs">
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

        {/* DAILY CHALLENGES */}
        {activeModal === 'daily' && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-[#6C5D50]">
              Виконуйте щоденні завдання, щоб отримати кристали, енергію та бонусні подарунки у чергу над дошкою.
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
                      <span className="flex items-center gap-0.5">
                        <Gem className="w-3 h-3 text-[#2C7BB6]" />+{q.rewardGems}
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
                <span className="flex items-center gap-1 font-bold text-sm text-[#2C7BB6] tabular-nums">
                  <Gem className="w-4 h-4" />5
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
                <span className="flex items-center gap-1 font-bold text-sm text-[#2C7BB6] tabular-nums">
                  <Gem className="w-4 h-4" />
                  12
                </span>
              </button>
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
                        <ItemArtwork kind="generator" chainId={genDef.chainId} level={1} />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] font-extrabold uppercase tracking-wide text-[#1B8A5A]">
                          Новий генератор!
                        </div>
                        <div className="font-display font-bold text-sm text-[#3D2D22] leading-tight">
                          {genDef.name}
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
              <span className="flex items-center gap-1">
                <Gem className="w-4 h-4 text-[#2C7BB6]" />+3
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

        {/* ADVENTURE CHAPTERS (TOWN RENOVATION WITH STARS) */}
        {activeModal === 'town' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FFF6E0] border border-[#E7C97D] px-3.5 py-2.5">
              <p className="text-xs text-[#6C5221] leading-snug">
                Виконуйте замовлення містян, щоб отримувати <strong>зірки пригоди</strong> та відкривати нові сцени!
              </p>
              <span className="flex items-center gap-1 font-display font-extrabold text-sm text-[#8F5919] shrink-0 tabular-nums">
                <Star className="w-4 h-4 fill-[#F5B727] text-[#D9822B]" />
                {stars}
              </span>
            </div>

            {[1, 2].map((chapterNum) => {
              const chTasks = townTasks.filter((t) => t.chapter === chapterNum);
              const chDone = chTasks.filter((t) => t.completed).length;
              const firstIncompleteIdx = townTasks.findIndex((t) => !t.completed);
              const chapterTitle =
                chapterNum === 1 ? 'Глава 1 · Світанок у містечку' : 'Глава 2 · Велике свято';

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
                            <span className="flex items-center gap-0.5">
                              <Gem className="w-3 h-3 text-[#2C7BB6]" />+{task.rewardGems}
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
            infoTarget.kind === 'generator'
              ? null
              : getItemDef(infoTarget.chainId, infoTarget.level);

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

              {/* Spawner source card */}
              {genDef && infoTarget.kind === 'item' && (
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
              )}

              {infoTarget.kind === 'bonus' && (
                <div className="rounded-xl bg-[#FAF5EC] border border-[#E2D5C0] px-3 py-2 text-xs text-[#6C5D50]">
                  Бонусний предмет — випадає під час злиття предметів високого рівня та за виконання завдань.
                </div>
              )}

              {/* Full sequence progression */}
              <div>
                <h4 className="text-xs font-bold text-[#6C5D50] mb-2">
                  Послідовність предметів ({chain.items.length})
                </h4>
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
            <div className="flex items-center justify-end gap-2.5 mt-5">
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
