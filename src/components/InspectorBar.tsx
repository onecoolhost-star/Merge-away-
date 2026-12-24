import {
  Archive,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  Coins,
  Gem,
  Info,
  Lock,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import {
  CHAINS,
  GENERATOR_RECHARGE_GEM_COST,
  GENERATORS,
  getItemDef,
  getMaxLevel,
} from '../game/catalog';
import { getGeneratorIdForItem } from '../game/engine';
import { BoardItem, GeneratorId } from '../game/types';
import { ItemArtwork } from './ItemArtwork';

interface InspectorBarProps {
  selectedItem: BoardItem | null;
  playerLevel: number;
  gems: number;
  storageCount: number;
  storageCapacity: number;
  storageHasSpace: boolean;
  unclaimedDiscoveriesCount: number;
  claimableDailyCount: number;
  hasAffordableTownTask: boolean;
  onGenerate: () => void;
  onRechargeGenerator: () => void;
  onCollect: () => void;
  onSell: () => void;
  onStore: () => void;
  onUnlockBubble: () => void;
  onPopBubble: () => void;
  onOpenInfo: () => void;
  onFocusGenerator: (chainId: BoardItem['chainId']) => void;
  onOpenStorage: () => void;
  onOpenCollection: () => void;
  onOpenDaily: () => void;
  onOpenTown: () => void;
}

export function InspectorBar({
  selectedItem,
  playerLevel,
  gems,
  storageCount,
  storageCapacity,
  storageHasSpace,
  unclaimedDiscoveriesCount,
  claimableDailyCount,
  hasAffordableTownTask,
  onGenerate,
  onRechargeGenerator,
  onCollect,
  onSell,
  onStore,
  onUnlockBubble,
  onPopBubble,
  onOpenInfo,
  onFocusGenerator,
  onOpenStorage,
  onOpenCollection,
  onOpenDaily,
  onOpenTown,
}: InspectorBarProps) {
  let leftContent = (
    <div className="flex items-center gap-2 min-w-0 text-xs text-[#736252]">
      <span className="font-semibold leading-tight">
        Натисніть предмет, щоб побачити його ланцюжок і генератор
      </span>
    </div>
  );

  // Instant inline sequence & spawner strip shown immediately when tapping any item!
  let chainStrip: React.ReactNode = null;

  if (selectedItem) {
    if (selectedItem.kind === 'generator') {
      const genId = getGeneratorIdForItem(selectedItem);
      const def = genId ? GENERATORS[genId] : null;
      if (def) {
        const isLocked = Boolean(selectedItem.locked);
        const chain = CHAINS[def.chainId];
        leftContent = (
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              type="button"
              onClick={onOpenInfo}
              className="flex items-center gap-2 min-w-0 flex-1 text-left rounded-xl hover:bg-[#F5ECE0] p-0.5 transition-colors cursor-pointer"
              title="Показати всі предмети цього генератора"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F4EDE0] flex items-center justify-center shrink-0 p-0.5">
                <ItemArtwork kind="generator" chainId={selectedItem.chainId} level={1} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-display font-bold text-xs text-[#3D2D22] truncate">
                    {def.name}
                  </span>
                  <Info className="w-3.5 h-3.5 text-[#2C7BB6] shrink-0" />
                </div>
                <div className="text-[10px] font-semibold text-[#8A7562] truncate">
                  {isLocked ? `Відкриється на рів. ${def.unlockLevel}` : `Створює: ${chain.title}`}
                </div>
              </div>
            </button>
            {isLocked ? (
              <span className="w-8 h-8 rounded-lg bg-[#EFE6D6] text-[#7D6A58] flex items-center justify-center shrink-0">
                <Lock className="w-3.5 h-3.5" />
              </span>
            ) : (selectedItem.charges ?? 0) <= 0 ? (
              <button
                type="button"
                disabled={gems < GENERATOR_RECHARGE_GEM_COST}
                onClick={onRechargeGenerator}
                className="flex items-center gap-0.5 px-2 py-1.5 rounded-xl bg-[#2C7BB6] hover:bg-[#236698] disabled:opacity-45 text-white text-[10px] font-bold shadow-[0_2px_0_#1A4E78] transition-colors shrink-0 cursor-pointer tabular-nums whitespace-nowrap"
                title="Миттєво зарядити генератор"
              >
                <Gem className="w-3 h-3" />
                {GENERATOR_RECHARGE_GEM_COST}
              </button>
            ) : (
              <button
                type="button"
                onClick={onGenerate}
                className="flex items-center gap-0.5 px-2.5 py-1.5 rounded-xl bg-[#20A362] hover:bg-[#198952] text-white text-[11px] font-bold shadow-[0_2px_0_#156E42] transition-colors shrink-0 cursor-pointer"
                title={`Створити предмет (-1 енергія), зараз рівень ${playerLevel}`}
              >
                <Zap className="w-3 h-3 fill-current" />
                +1
              </button>
            )}
          </div>
        );

        chainStrip = (
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 pt-1.5 border-t border-[#ECE1CE]">
            <span className="text-[9px] font-extrabold text-[#8A7562] shrink-0 pr-0.5">
              Дає:
            </span>
            {chain.items.map((item, idx) => (
              <div key={item.level} className="flex items-center gap-0.5 shrink-0">
                {idx > 0 && <ChevronRight className="w-2.5 h-2.5 text-[#C7B69B] shrink-0" />}
                <button
                  type="button"
                  onClick={onOpenInfo}
                  title={`${item.name} (рів. ${item.level})`}
                  className="relative w-7 h-7 rounded-lg bg-[#F5EFE4] hover:bg-[#EBE0CE] border border-[#E0D2BC] flex items-center justify-center cursor-pointer"
                >
                  <ItemArtwork kind="item" chainId={def.chainId} level={item.level} className="w-[88%] h-[88%]" />
                  <span className="absolute -bottom-0.5 -right-0.5 text-[7px] font-extrabold text-[#4F3E30] bg-[#FFFDF8] rounded px-0.5 leading-tight tabular-nums">
                    {item.level}
                  </span>
                </button>
              </div>
            ))}
          </div>
        );
      }
    } else {
      const chain = CHAINS[selectedItem.chainId];
      const itemDef = getItemDef(selectedItem.chainId, selectedItem.level);
      const maxLv = getMaxLevel(selectedItem.chainId);
      const genKey = `gen_${selectedItem.chainId}` as GeneratorId;
      const sourceGen = selectedItem.kind === 'item' && genKey in GENERATORS ? GENERATORS[genKey] : null;

      leftContent = (
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            type="button"
            onClick={onOpenInfo}
            className="flex items-center gap-2 min-w-0 flex-1 text-left rounded-xl hover:bg-[#F5ECE0] p-0.5 transition-colors cursor-pointer"
            title="Відкрити повний опис ланцюжка та генератора"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 p-0.5"
              style={{ backgroundColor: chain.bgTint }}
            >
              <ItemArtwork
                kind={selectedItem.kind}
                chainId={selectedItem.chainId}
                level={selectedItem.level}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="font-display font-bold text-xs text-[#3D2D22] truncate">
                  {itemDef.name}
                </span>
                <Info className="w-3.5 h-3.5 text-[#2C7BB6] shrink-0" />
              </div>
              <div className="text-[10px] font-semibold text-[#8A7562] tabular-nums truncate">
                {selectedItem.isBubble
                  ? `Бульбашка · Копія рів. ${selectedItem.level}`
                  : `Рів. ${selectedItem.level}/${maxLv}${sourceGen ? ` · ${sourceGen.name}` : ''}`}
              </div>
            </div>
          </button>

          {!selectedItem.locked &&
            (selectedItem.isBubble ? (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={onPopBubble}
                  className="px-2 py-1.5 rounded-xl bg-[#EDF5FA] hover:bg-[#DCEBF5] border border-[#BBD8EA] text-[#2B6482] text-[10px] font-extrabold transition-colors cursor-pointer whitespace-nowrap"
                  title="Луснути бульбашку за монетку"
                >
                  Луснути
                </button>
                <button
                  type="button"
                  disabled={gems < (selectedItem.bubbleGemCost ?? 2)}
                  onClick={onUnlockBubble}
                  className="flex items-center gap-0.5 px-2 py-1.5 rounded-xl bg-[#2C7BB6] hover:bg-[#236698] disabled:opacity-45 text-white text-[10px] font-bold shadow-[0_2px_0_#1A4E78] transition-colors cursor-pointer tabular-nums whitespace-nowrap"
                  title="Отримати копію предмета миттєво"
                >
                  <Sparkles className="w-3 h-3" />
                  <Gem className="w-2.5 h-2.5" />
                  {selectedItem.bubbleGemCost ?? 2}
                </button>
              </div>
            ) : selectedItem.kind === 'bonus' ? (
              <button
                type="button"
                onClick={onCollect}
                className="px-2.5 py-1.5 rounded-xl bg-[#E08A24] hover:bg-[#C77618] text-white text-[11px] font-bold shadow-[0_2px_0_#A65F10] transition-colors shrink-0 cursor-pointer tabular-nums whitespace-nowrap"
              >
                +{itemDef.collectValue}
              </button>
            ) : (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={onStore}
                  disabled={!storageHasSpace}
                  className="w-8 h-8 rounded-xl bg-[#F4EDE0] hover:bg-[#E9DFCD] disabled:opacity-40 text-[#5B4B3E] flex items-center justify-center transition-colors cursor-pointer"
                  title={storageHasSpace ? 'В комору' : 'Комора заповнена'}
                >
                  <Archive className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onSell}
                  className="flex items-center gap-0.5 px-2 py-1.5 rounded-xl bg-[#FDF2DC] hover:bg-[#F7E5C0] border border-[#E6D0A3] text-[#8E5718] text-[11px] font-extrabold transition-colors cursor-pointer tabular-nums whitespace-nowrap"
                  title="Продати за монети"
                >
                  <Coins className="w-3 h-3" />+{itemDef.sellValue}
                </button>
              </div>
            ))}
        </div>
      );

      // Show spawner icon + full sequence right inline on tap!
      chainStrip = (
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 pt-1.5 border-t border-[#ECE1CE]">
          {sourceGen && (
            <div className="flex items-center gap-0.5 shrink-0 pr-1 mr-0.5 border-r border-[#E2D5C0]">
              <button
                type="button"
                onClick={() => onFocusGenerator(sourceGen.chainId)}
                title={`Знайти генератор: ${sourceGen.name}`}
                className="relative w-7 h-7 rounded-lg border-2 border-[#D9822B] bg-[#FFF6E3] hover:brightness-95 flex items-center justify-center cursor-pointer shadow-xs"
              >
                <ItemArtwork kind="generator" chainId={sourceGen.chainId} level={1} className="w-[90%] h-[90%]" />
              </button>
              <ChevronRight className="w-2.5 h-2.5 text-[#D9822B] shrink-0" />
            </div>
          )}

          {chain.items.map((item, idx) => {
            const isCurrent = item.level === selectedItem.level;
            return (
              <div key={item.level} className="flex items-center gap-0.5 shrink-0">
                {idx > 0 && <ChevronRight className="w-2.5 h-2.5 text-[#C7B69B] shrink-0" />}
                <button
                  type="button"
                  onClick={onOpenInfo}
                  title={`${item.name} (рів. ${item.level})`}
                  className={`relative w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-all ${
                    isCurrent
                      ? 'bg-[#DCF5E7] border-2 border-[#20A362] scale-105 shadow-xs'
                      : 'bg-[#F5EFE4] hover:bg-[#EBE0CE] border border-[#E0D2BC]'
                  }`}
                >
                  <ItemArtwork
                    kind={chain.kind === 'bonus' ? 'bonus' : 'item'}
                    chainId={selectedItem.chainId}
                    level={item.level}
                    className="w-[88%] h-[88%]"
                  />
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 text-[7px] font-extrabold rounded px-0.5 leading-tight tabular-nums ${
                      isCurrent ? 'bg-[#20A362] text-white' : 'bg-[#FFFDF8] text-[#4F3E30]'
                    }`}
                  >
                    {item.level}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      );
    }
  }

  return (
    <footer className="w-full max-w-[468px] mx-auto px-0.5">
      <div className="rounded-2xl bg-[#FFFDF8]/96 border-2 border-[#DECDB2] shadow-[0_4px_0_#C7B394] px-2.5 py-1.5 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 min-h-[46px]">
          <div className="flex-1 min-w-0">{leftContent}</div>

          <div className="flex items-center gap-1 pl-1.5 border-l border-[#E8DEC9] shrink-0">
            <button
              type="button"
              onClick={onOpenStorage}
              className="relative w-9 h-10 rounded-xl bg-gradient-to-b from-[#FAF3E6] to-[#EDE2CF] border border-[#D4C3A7] shadow-[0_2px_0_#C1AD8E] hover:brightness-[0.98] flex flex-col items-center justify-center text-[#6E4F3A] transition-all cursor-pointer"
              aria-label="Комора"
              title={`Комора (${storageCount}/${storageCapacity})`}
            >
              <Archive className="w-3.5 h-3.5" />
              <span className="text-[7px] font-extrabold tabular-nums leading-none mt-0.5">
                {storageCount}/{storageCapacity}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenDaily}
              className="relative w-9 h-10 rounded-xl bg-gradient-to-b from-[#EEF6FC] to-[#D8EAF8] border border-[#A5CBE8] shadow-[0_2px_0_#7EB0D6] hover:brightness-[0.98] flex flex-col items-center justify-center text-[#1F5E8E] transition-all cursor-pointer"
              aria-label="Щоденні виклики"
              title="Щоденні виклики"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span className="text-[7px] font-extrabold leading-none mt-0.5">Дня</span>
              {claimableDailyCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#20A362] text-white text-[8px] font-extrabold flex items-center justify-center ring-1.5 ring-white tabular-nums">
                  {claimableDailyCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCollection}
              className="relative w-9 h-10 rounded-xl bg-gradient-to-b from-[#EBF7F0] to-[#D4EDE0] border border-[#A5D4BA] shadow-[0_2px_0_#7FB899] hover:brightness-[0.98] flex flex-col items-center justify-center text-[#1B7A4B] transition-all cursor-pointer"
              aria-label="Книга та наклейки"
              title="Книга колекції та альбом наклейок"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[7px] font-extrabold leading-none mt-0.5">Книга</span>
              {unclaimedDiscoveriesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#20A362] text-white text-[8px] font-extrabold flex items-center justify-center ring-1.5 ring-white tabular-nums">
                  {unclaimedDiscoveriesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenTown}
              className="relative w-9 h-10 rounded-xl bg-gradient-to-b from-[#FFF6E3] to-[#F7E5BF] border border-[#E3C58A] shadow-[0_2px_0_#CAA462] hover:brightness-[0.98] flex flex-col items-center justify-center text-[#8F5919] transition-all cursor-pointer"
              aria-label="Глави пригоди"
              title="Глави пригоди та відновлення площі"
            >
              <Star className="w-3.5 h-3.5 fill-[#F5B727]" />
              <span className="text-[7px] font-extrabold leading-none mt-0.5">Глави</span>
              {hasAffordableTownTask && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#E04E4E] ring-2 ring-white" />
              )}
            </button>
          </div>
        </div>

        {/* Immediate spawner + sequence preview strip on tap! */}
        {chainStrip}
      </div>
    </footer>
  );
}
