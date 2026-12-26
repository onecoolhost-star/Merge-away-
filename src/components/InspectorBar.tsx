import {
  Archive,
  ArrowUp,
  BookOpen,
  Check,
  ChevronRight,
  Coins,
  Gem,
  Info,
  Lock,
  Sparkles,
  Star,
  Undo2,
  Zap,
} from 'lucide-react';
import {
  CHAINS,
  GENERATOR_RECHARGE_GEM_COST,
  GENERATORS,
  MAX_GEN_PART_LEVEL,
  MAX_GENERATOR_LEVEL,
  formatCooldown,
  getGenPartName,
  getGenPartSellValue,
  getGeneratorDropTable,
  getGeneratorStats,
  getItemDef,
  getMaxLevel,
  getXpNeededForLevel,
  isBoosterChain,
} from '../game/catalog';
import { getGeneratorIdForItem } from '../game/engine';
import { BoardItem, GeneratorId } from '../game/types';
import { ItemArtwork } from './ItemArtwork';

interface InspectorBarProps {
  selectedItem: BoardItem | null;
  playerLevel: number;
  playerXp?: number;
  energyBoost: 1 | 2;
  coins?: number;
  gems: number;
  storageCount: number;
  storageCapacity: number;
  storageHasSpace: boolean;
  unclaimedDiscoveriesCount: number;
  claimableDailyCount: number;
  hasAffordableTownTask: boolean;
  undoSellLabel?: string | null;
  onUndoSell?: () => void;
  onGenerate: () => void;
  onUpgradeGenerator?: () => void;
  onRechargeGenerator: () => void;
  onCollect: () => void;
  onSell: () => void;
  onStore: () => void;
  onUnlockBubble: () => void;
  onPopBubble: () => void;
  onOpenInfo: () => void;
  onFocusGenerator: (chainId: BoardItem['chainId']) => void;
  canQuickSubmit?: boolean;
  onQuickSubmit?: () => void;
  onOpenStorage: () => void;
  onOpenCollection: () => void;
  onOpenDaily: () => void;
  onOpenTown: () => void;
}

export function InspectorBar({
  selectedItem,
  playerLevel,
  playerXp = 0,
  energyBoost,
  coins = 0,
  gems,
  storageCount,
  storageCapacity,
  storageHasSpace,
  unclaimedDiscoveriesCount,
  claimableDailyCount,
  hasAffordableTownTask,
  undoSellLabel,
  onUndoSell,
  onGenerate,
  onUpgradeGenerator,
  onRechargeGenerator,
  onCollect,
  onSell,
  onStore,
  onUnlockBubble,
  onPopBubble,
  onOpenInfo,
  onFocusGenerator,
  canQuickSubmit = false,
  onQuickSubmit,
  onOpenStorage,
  onOpenCollection,
  onOpenDaily,
  onOpenTown,
}: InspectorBarProps) {
  const nextGenDef =
    Object.values(GENERATORS)
      .filter((g) => g.unlockLevel > playerLevel)
      .sort((a, b) => a.unlockLevel - b.unlockLevel)[0] ?? null;
  const xpNeeded = getXpNeededForLevel(playerLevel);
  const xpPct = Math.min(100, Math.round((playerXp / xpNeeded) * 100));

  let leftContent = undoSellLabel && onUndoSell ? (
    <div className="flex items-center justify-between gap-1.5 min-w-0 text-xs text-[#736252]">
      <span className="font-semibold leading-tight truncate">
        Продано: {undoSellLabel}
      </span>
      <button
        type="button"
        onClick={onUndoSell}
        className="flex items-center gap-1 px-2 py-1 rounded-xl bg-gradient-to-b from-[#FFE6AE] to-[#F5C968] hover:brightness-98 border border-[#D49A2A] shadow-[0_2px_0_#A67312] text-[#4E310B] text-[10px] font-extrabold shrink-0 cursor-pointer whitespace-nowrap"
        title="Повернути проданий предмет на дошку"
      >
        <Undo2 className="w-3 h-3" />
        Скасувати
      </button>
    </div>
  ) : nextGenDef ? (
    <button
      type="button"
      onClick={onOpenCollection}
      className="flex items-center gap-2 min-w-0 w-full text-left rounded-xl hover:bg-[#EFE2CC]/60 px-0.5 py-0.5 transition-colors cursor-pointer"
      title={`Відкриється на рівні ${nextGenDef.unlockLevel}`}
    >
      <div
        className="w-8 h-8 rounded-lg border border-[#D8C4A4] flex items-center justify-center shrink-0 p-0.5"
        style={{ backgroundColor: nextGenDef.bgTint }}
      >
        <ItemArtwork
          kind="generator"
          chainId={nextGenDef.chainId}
          level={1}
          className="grayscale opacity-65"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold text-[#5B412C] leading-tight">
          <span className="truncate">Далі: {nextGenDef.name}</span>
          <span className="text-[#8A6D4E] shrink-0 tabular-nums">
            Рів. {nextGenDef.unlockLevel}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-1">
          <div className="h-1.5 flex-1 rounded-full bg-[#DFCEB2] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#5CC4FF] to-[#2072CC] transition-all duration-300"
              style={{ width: `${xpPct}%` }}
            />
          </div>
          <span className="text-[8px] font-extrabold text-[#755A40] tabular-nums shrink-0">
            {playerXp}/{xpNeeded} XP
          </span>
        </div>
      </div>
    </button>
  ) : (
    <div className="flex items-center gap-1.5 min-w-0 text-xs text-[#6E5132]">
      <Sparkles className="w-3.5 h-3.5 text-[#D9822B] shrink-0" />
      <span className="font-bold leading-tight truncate">
        Усі 16 генераторів відкрито! Тисніть предмет для ланцюжка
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
        const stats = getGeneratorStats(def, selectedItem.level);
        const canUpgrade = !isLocked && selectedItem.level < MAX_GENERATOR_LEVEL;
        const canAffordUpgrade = canUpgrade && coins >= stats.upgradeCoinCost;
        leftContent = (
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={onOpenInfo}
              className="flex items-center gap-2 min-w-0 flex-1 text-left rounded-xl hover:bg-[#F5ECE0] p-0.5 transition-colors cursor-pointer"
              title="Показати всі предмети цього генератора"
            >
              <div className="relative w-8 h-8 rounded-lg bg-[#F4EDE0] flex items-center justify-center shrink-0 p-0.5">
                <ItemArtwork kind="generator" chainId={selectedItem.chainId} level={1} />
                {!isLocked && (
                  <span className="absolute -bottom-0.5 -right-0.5 px-1 rounded-full bg-gradient-to-b from-[#FFE066] to-[#D97706] text-[#4A2E07] text-[7px] font-extrabold leading-tight ring-1 ring-white tabular-nums">
                    ★{selectedItem.level}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <span className="font-display font-bold text-xs text-[#3D2D22] truncate">
                    {def.name}
                  </span>
                  <Info className="w-3.5 h-3.5 text-[#2C7BB6] shrink-0" />
                </div>
                <div className="text-[10px] font-semibold text-[#8A7562] truncate tabular-nums">
                  {isLocked
                    ? `Відкриється на рів. ${def.unlockLevel}`
                    : `Рів. ${selectedItem.level}/${MAX_GENERATOR_LEVEL} · ⚡${stats.maxCharges} · ${formatCooldown(stats.rechargeMs)}`}
                </div>
              </div>
            </button>
            {isLocked ? (
              <span className="w-8 h-8 rounded-lg bg-[#EFE6D6] text-[#7D6A58] flex items-center justify-center shrink-0">
                <Lock className="w-3.5 h-3.5" />
              </span>
            ) : (
              <div className="flex items-center gap-1 shrink-0">
                {canUpgrade && onUpgradeGenerator && (
                  <button
                    type="button"
                    disabled={!canAffordUpgrade}
                    onClick={onUpgradeGenerator}
                    className={`gloss-cap flex items-center gap-0.5 px-1.5 py-1.5 rounded-xl text-[10px] font-extrabold transition-all shrink-0 cursor-pointer tabular-nums whitespace-nowrap ${
                      canAffordUpgrade
                        ? 'bg-gradient-to-b from-[#FFE066] to-[#E5A11A] hover:brightness-105 text-[#4A2E07] shadow-[0_2px_0_#A67312]'
                        : 'bg-[#EDE3D2] text-[#8F7C66] opacity-70 cursor-not-allowed'
                    }`}
                    title={`Покращити до рів. ${selectedItem.level + 1}: більше зарядів (30–40), швидша перезарядка (1–2 хв), вищий шанс рідкісних предметів`}
                  >
                    <ArrowUp className="relative z-10 w-3 h-3 stroke-[3]" />
                    <Coins className="relative z-10 w-2.5 h-2.5" />
                    <span className="relative z-10">{stats.upgradeCoinCost}</span>
                  </button>
                )}
                {(selectedItem.charges ?? 0) <= 0 ? (
                  <button
                    type="button"
                    disabled={gems < GENERATOR_RECHARGE_GEM_COST}
                    onClick={onRechargeGenerator}
                    className="flex items-center gap-0.5 px-2 py-1.5 rounded-xl bg-gradient-to-b from-[#EC4899] to-[#DB2777] hover:brightness-105 disabled:opacity-45 text-white text-[10px] font-bold shadow-[0_2px_0_#9D174D] transition-all shrink-0 cursor-pointer tabular-nums whitespace-nowrap"
                    title="Миттєво зарядити генератор"
                  >
                    <Gem className="w-3 h-3" />
                    {GENERATOR_RECHARGE_GEM_COST}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGenerate}
                    className={`flex items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-white text-[11px] font-bold transition-all shrink-0 cursor-pointer tabular-nums ${
                      energyBoost === 2
                        ? 'bg-gradient-to-b from-[#A78BFA] to-[#7C3AED] hover:brightness-105 shadow-[0_2px_0_#4C1D95]'
                        : 'bg-[#20A362] hover:bg-[#198952] shadow-[0_2px_0_#156E42]'
                    }`}
                    title={`Створити предмет (-${energyBoost} енергія), зараз рівень ${playerLevel}`}
                  >
                    <Zap className="w-3 h-3 fill-current" />
                    {energyBoost === 2 ? '×2' : '+1'}
                  </button>
                )}
              </div>
            )}
          </div>
        );

        const dropTable = genId ? getGeneratorDropTable(genId, selectedItem.level) : [];
        chainStrip = (
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 pt-1 border-t border-[#ECE1CE]">
            {dropTable.map((entry) => {
              const eChain = CHAINS[entry.chainId];
              return (
                <button
                  key={entry.chainId}
                  type="button"
                  onClick={onOpenInfo}
                  title={`${eChain.title}: шанс випадіння ${entry.percent}%`}
                  className={`flex items-center gap-0.5 px-1 py-0.5 rounded-md border shrink-0 cursor-pointer transition-colors ${
                    entry.rarity === 'primary'
                      ? 'bg-[#FFF5DD] border-[#E0B85A] text-[#5B3D0A]'
                      : entry.rarity === 'secondary'
                        ? 'bg-[#EBF5FF] border-[#93C5FD] text-[#1E3A8A]'
                        : 'bg-[#FDF0F7] border-[#F4A6D0] text-[#9D174D]'
                  }`}
                >
                  <ItemArtwork kind="item" chainId={entry.chainId} level={1} className="w-4 h-4 shrink-0" />
                  <span className="text-[7.5px] font-extrabold tabular-nums leading-none">
                    {entry.percent}%
                  </span>
                </button>
              );
            })}
            <span className="w-px h-4 bg-[#E2D5C0] shrink-0 mx-0.5" aria-hidden="true" />
            {chain.items.map((item, idx) => (
              <div key={item.level} className="flex items-center gap-0.5 shrink-0">
                {idx > 0 && <ChevronRight className="w-2 h-2 text-[#C7B69B] shrink-0" />}
                <button
                  type="button"
                  onClick={onOpenInfo}
                  title={`${item.name} (рів. ${item.level})`}
                  className="relative w-6 h-6 rounded-md bg-[#F5EFE4] hover:bg-[#EBE0CE] border border-[#E0D2BC] flex items-center justify-center cursor-pointer"
                >
                  <ItemArtwork kind="item" chainId={def.chainId} level={item.level} className="w-[88%] h-[88%]" />
                  <span className="absolute -bottom-0.5 -right-0.5 text-[6px] font-extrabold text-[#4F3E30] bg-[#FFFDF8] rounded px-0.5 leading-tight tabular-nums">
                    {item.level}
                  </span>
                </button>
              </div>
            ))}
          </div>
        );
      }
    } else if (selectedItem.kind === 'genPart') {
      const genKey = `gen_${selectedItem.chainId}` as GeneratorId;
      const def = genKey in GENERATORS ? GENERATORS[genKey] : null;
      const partName = getGenPartName(selectedItem.chainId, selectedItem.level);
      const sellVal = getGenPartSellValue(selectedItem.level);

      leftContent = (
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            type="button"
            onClick={onOpenInfo}
            className="flex items-center gap-2 min-w-0 flex-1 text-left rounded-xl hover:bg-[#F5ECE0] p-0.5 transition-colors cursor-pointer"
            title="Показати схему складання генератора"
          >
            <div className="w-8 h-8 rounded-lg bg-[#EBF5FF] border border-[#93C5FD] flex items-center justify-center shrink-0 p-0.5">
              <ItemArtwork kind="genPart" chainId={selectedItem.chainId} level={selectedItem.level} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="font-display font-bold text-xs text-[#1E3A8A] truncate">
                  {partName}
                </span>
                <Info className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
              </div>
              <div className="text-[10px] font-semibold text-[#5A7596] truncate tabular-nums">
                {selectedItem.level >= MAX_GEN_PART_LEVEL
                  ? 'Злийте 2 однакові — отримаєте генератор!'
                  : `Частина ${selectedItem.level}/${MAX_GEN_PART_LEVEL} · Злийте 2 однакові`}
              </div>
            </div>
          </button>

          {!selectedItem.locked && (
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
                title="Продати деталь за монети"
              >
                <Coins className="w-3 h-3" />+{sellVal}
              </button>
            </div>
          )}
        </div>
      );

      chainStrip = (
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 pt-1 border-t border-[#D8E7F5]">
          <span className="text-[8px] font-extrabold text-[#2563EB] shrink-0 pr-0.5">
            Збірка:
          </span>
          {[1, 2, 3].map((lvl, idx) => {
            const isCurrent = selectedItem.level === lvl;
            return (
              <div key={lvl} className="flex items-center gap-0.5 shrink-0">
                {idx > 0 && <ChevronRight className="w-2.5 h-2.5 text-[#93C5FD] shrink-0" />}
                <button
                  type="button"
                  onClick={onOpenInfo}
                  className={`relative w-6 h-6 rounded-md flex items-center justify-center cursor-pointer transition-all ${
                    isCurrent
                      ? 'bg-[#DBEAFE] border-2 border-[#2563EB] scale-105 shadow-xs'
                      : 'bg-[#F4F9FF] hover:bg-[#E3F0FF] border border-[#BFD8F5]'
                  }`}
                  title={`Частина ${lvl}/3`}
                >
                  <ItemArtwork kind="genPart" chainId={selectedItem.chainId} level={lvl} className="w-[88%] h-[88%]" />
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 text-[6px] font-extrabold rounded px-0.5 leading-tight tabular-nums ${
                      isCurrent ? 'bg-[#2563EB] text-white' : 'bg-white text-[#1E3A8A]'
                    }`}
                  >
                    {lvl}
                  </span>
                </button>
              </div>
            );
          })}
          <ChevronRight className="w-2.5 h-2.5 text-[#EAB308] shrink-0" />
          <button
            type="button"
            onClick={onOpenInfo}
            className="relative w-7 h-6 rounded-md bg-gradient-to-b from-[#FFFBEB] to-[#FDE68A] border-2 border-[#EAB308] flex items-center justify-center cursor-pointer shrink-0 shadow-xs"
            title={def ? `Готовий генератор: ${def.name}` : 'Готовий генератор'}
          >
            <ItemArtwork kind="generator" chainId={selectedItem.chainId} level={1} className="w-[92%] h-[92%]" />
          </button>
          <span className="text-[8px] font-extrabold text-[#9A6008] pl-0.5 shrink-0">
            Генератор!
          </span>
        </div>
      );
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
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 p-0.5"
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
                  : selectedItem.kind === 'bonus' && isBoosterChain(selectedItem.chainId)
                    ? selectedItem.level < 4
                      ? `Частина ${selectedItem.level}/3 · Злийте 2 однакові`
                      : selectedItem.chainId === 'boostEnergy'
                        ? '2:00 безлімітної енергії (∞)'
                        : selectedItem.chainId === 'boostRecharge'
                          ? 'Миттєво зарядити всі генератори'
                          : 'Перетягніть на предмет (+1 рів.)'
                    : canQuickSubmit
                      ? 'Готово! ×2 клік — здати замовлення'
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
                  className="flex items-center gap-0.5 px-2 py-1.5 rounded-xl bg-gradient-to-b from-[#EC4899] to-[#DB2777] hover:brightness-105 disabled:opacity-45 text-white text-[10px] font-bold shadow-[0_2px_0_#9D174D] transition-all cursor-pointer tabular-nums whitespace-nowrap"
                  title="Отримати копію предмета миттєво"
                >
                  <Sparkles className="w-3 h-3" />
                  <Gem className="w-2.5 h-2.5" />
                  {selectedItem.bubbleGemCost ?? 2}
                </button>
              </div>
            ) : selectedItem.kind === 'bonus' && isBoosterChain(selectedItem.chainId) ? (
              selectedItem.level < 4 ? (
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
                    title="Продати частину за монети"
                  >
                    <Coins className="w-3 h-3" />+{itemDef.sellValue}
                  </button>
                </div>
              ) : selectedItem.chainId === 'boostEnergy' ? (
                <button
                  type="button"
                  onClick={onCollect}
                  className="gloss-cap px-2.5 py-1.5 rounded-xl bg-gradient-to-b from-[#22D3EE] to-[#0284C7] hover:brightness-105 text-white text-[10px] font-extrabold shadow-[0_2px_0_#075985] transition-all shrink-0 cursor-pointer tabular-nums whitespace-nowrap"
                  title="Активувати 2 хвилини безкінечної енергії"
                >
                  <span className="relative z-10">∞ +2:00</span>
                </button>
              ) : selectedItem.chainId === 'boostRecharge' ? (
                <button
                  type="button"
                  onClick={onCollect}
                  className="gloss-cap px-2.5 py-1.5 rounded-xl bg-gradient-to-b from-[#34D399] to-[#059669] hover:brightness-105 text-white text-[10px] font-extrabold shadow-[0_2px_0_#065F46] transition-all shrink-0 cursor-pointer whitespace-nowrap"
                  title="Миттєво зарядити всі генератори на дошці"
                >
                  <span className="relative z-10">↻ Все</span>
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
                    title="Продати картку за монети"
                  >
                    <Coins className="w-3 h-3" />+{itemDef.sellValue}
                  </button>
                </div>
              )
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
                {canQuickSubmit && onQuickSubmit && (
                  <button
                    type="button"
                    onClick={onQuickSubmit}
                    className="gloss-cap flex items-center gap-0.5 px-2 py-1.5 rounded-xl bg-gradient-to-b from-[#34D982] to-[#179654] hover:brightness-105 text-white text-[10px] font-extrabold shadow-[0_2px_0_#0F6B3B] transition-all cursor-pointer whitespace-nowrap"
                    title="Здати виконане замовлення"
                  >
                    <Check className="relative z-10 w-3 h-3 stroke-[3]" />
                    <span className="relative z-10">Здати</span>
                  </button>
                )}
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
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 pt-1 border-t border-[#ECE1CE]">
          {sourceGen && (
            <div className="flex items-center gap-0.5 shrink-0 pr-1 mr-0.5 border-r border-[#E2D5C0]">
              <button
                type="button"
                onClick={() => onFocusGenerator(sourceGen.chainId)}
                title={`Знайти генератор: ${sourceGen.name}`}
                className="relative w-6 h-6 rounded-md border-2 border-[#D9822B] bg-[#FFF6E3] hover:brightness-95 flex items-center justify-center cursor-pointer shadow-xs"
              >
                <ItemArtwork kind="generator" chainId={sourceGen.chainId} level={1} className="w-[90%] h-[90%]" />
              </button>
              <ChevronRight className="w-2 h-2 text-[#D9822B] shrink-0" />
            </div>
          )}

          {chain.items.map((item, idx) => {
            const isCurrent = item.level === selectedItem.level;
            return (
              <div key={item.level} className="flex items-center gap-0.5 shrink-0">
                {idx > 0 && <ChevronRight className="w-2 h-2 text-[#C7B69B] shrink-0" />}
                <button
                  type="button"
                  onClick={onOpenInfo}
                  title={`${item.name} (рів. ${item.level})`}
                  className={`relative w-6 h-6 rounded-md flex items-center justify-center cursor-pointer transition-all ${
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
                    className={`absolute -bottom-0.5 -right-0.5 text-[6px] font-extrabold rounded px-0.5 leading-tight tabular-nums ${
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
    <footer className="w-full mx-auto px-0.5">
      <div className="rounded-[20px] bg-gradient-to-b from-[#FFFDF9] via-[#FBF1DF] to-[#EED5AD] border-2 border-[#C99B5E] shadow-[0_4px_0_#8C6434,0_7px_16px_rgba(47,30,18,0.22),inset_0_2px_0_rgba(255,255,255,0.98),inset_0_-1.5px_0_rgba(148,109,60,0.24)] px-2 py-1 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-1.5 min-h-[38px]">
          <div className="flex-1 min-w-0">{leftContent}</div>

          <div className="flex items-center gap-1 pl-1.5 border-l-2 border-[#DEC69E] shrink-0">
            <button
              type="button"
              onClick={onOpenStorage}
              className="gloss-cap relative w-[34px] h-[38px] rounded-[12px] bg-gradient-to-b from-[#FFF9EE] via-[#EFE0C5] to-[#DFC498] border-2 border-[#C49E6A] ring-1 ring-inset ring-white/70 shadow-[0_3px_0_#8C693B,0_4px_8px_rgba(62,40,18,0.16)] hover:brightness-[1.03] active:translate-y-[1.5px] flex flex-col items-center justify-center text-[#5C3D24] transition-all cursor-pointer"
              aria-label="Комора"
              title={`Комора (${storageCount}/${storageCapacity})`}
            >
              <Archive className="relative z-10 w-3.5 h-3.5" />
              <span className="relative z-10 text-[7px] font-display font-extrabold tabular-nums leading-none mt-0.5">
                {storageCount}/{storageCapacity}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenDaily}
              className="gloss-cap relative w-[34px] h-[38px] rounded-[12px] bg-gradient-to-b from-[#FFECF5] via-[#F7B8DA] to-[#EA8EC0] border-2 border-[#D6589B] ring-1 ring-inset ring-white/70 shadow-[0_3px_0_#9E2C69,0_4px_8px_rgba(120,24,72,0.18)] hover:brightness-[1.03] active:translate-y-[1.5px] flex flex-col items-center justify-center text-[#6E0E3E] transition-all cursor-pointer"
              aria-label="Події, сезон і кубик удачі"
              title="Події: Щоденні виклики, Сезонний пропуск, Кубик і Колесо удачі"
            >
              <Sparkles className="relative z-10 w-3.5 h-3.5" />
              <span className="relative z-10 text-[7px] font-display font-extrabold leading-none mt-0.5">Події</span>
              {claimableDailyCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 z-20 min-w-[15px] h-[15px] px-0.5 rounded-full bg-gradient-to-b from-[#FF4D9C] to-[#C81B68] text-white text-[8px] font-extrabold flex items-center justify-center ring-1.5 ring-white shadow-sm tabular-nums animate-tut-bounce">
                  {claimableDailyCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCollection}
              className="gloss-cap relative w-[34px] h-[38px] rounded-[12px] bg-gradient-to-b from-[#E8FCF2] via-[#B4EACD] to-[#7ED6A8] border-2 border-[#42A875] ring-1 ring-inset ring-white/70 shadow-[0_3px_0_#24734B,0_4px_8px_rgba(18,90,52,0.18)] hover:brightness-[1.03] active:translate-y-[1.5px] flex flex-col items-center justify-center text-[#0E4F2F] transition-all cursor-pointer"
              aria-label="Книга та наклейки"
              title="Книга колекції, наклейки та генератори"
            >
              <BookOpen className="relative z-10 w-3.5 h-3.5" />
              <span className="relative z-10 text-[7px] font-display font-extrabold leading-none mt-0.5">Книга</span>
              {unclaimedDiscoveriesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 z-20 min-w-[15px] h-[15px] px-0.5 rounded-full bg-gradient-to-b from-[#34D982] to-[#158F4F] text-white text-[8px] font-extrabold flex items-center justify-center ring-1.5 ring-white shadow-sm tabular-nums animate-tut-bounce">
                  {unclaimedDiscoveriesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenTown}
              className="gloss-cap relative w-[34px] h-[38px] rounded-[12px] bg-gradient-to-b from-[#FFF7DA] via-[#FAD985] to-[#F2C04B] border-2 border-[#D4941E] ring-1 ring-inset ring-white/75 shadow-[0_3px_0_#9A650A,0_4px_8px_rgba(128,82,12,0.2)] hover:brightness-[1.03] active:translate-y-[1.5px] flex flex-col items-center justify-center text-[#5C3604] transition-all cursor-pointer"
              aria-label="Глави пригоди"
              title="Глави пригоди, Зіркова скриня та фони"
            >
              <Star className="relative z-10 w-3.5 h-3.5 fill-white text-[#A86908] drop-shadow-[0_1px_0_rgba(255,255,255,0.5)]" />
              <span className="relative z-10 text-[7px] font-display font-extrabold leading-none mt-0.5">Глави</span>
              {hasAffordableTownTask && (
                <span className="absolute -top-1.5 -right-1.5 z-20 w-[15px] h-[15px] rounded-full bg-gradient-to-b from-[#FF5D5D] to-[#C92A2A] text-white text-[9px] font-extrabold leading-none flex items-center justify-center ring-1.5 ring-white shadow-sm animate-tut-bounce">
                  !
                </span>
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
