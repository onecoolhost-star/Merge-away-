import { Coins, Gem, Lightbulb, Plus, RotateCcw, Star, Volume2, VolumeX, Zap } from 'lucide-react';
import { ENERGY_RECHARGE_MS, getXpNeededForLevel } from '../game/catalog';

interface HudBarProps {
  level: number;
  xp: number;
  coins: number;
  gems: number;
  stars: number;
  energy: number;
  maxEnergy: number;
  energyBoost: 1 | 2;
  lastEnergyAt: number;
  now: number;
  muted: boolean;
  onOpenEnergy: () => void;
  onToggleBoost: () => void;
  onOpenTown: () => void;
  onTriggerHint: () => void;
  onToggleMute: () => void;
  onOpenReset: () => void;
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function HudBar({
  level,
  xp,
  coins,
  gems,
  stars,
  energy,
  maxEnergy,
  energyBoost,
  lastEnergyAt,
  now,
  muted,
  onOpenEnergy,
  onToggleBoost,
  onOpenTown,
  onTriggerHint,
  onToggleMute,
  onOpenReset,
}: HudBarProps) {
  const xpNeeded = getXpNeededForLevel(level);
  const xpPct = Math.min(100, Math.round((xp / xpNeeded) * 100));
  const energyMissing = energy < maxEnergy;
  const energyRemainingMs = energyMissing
    ? ENERGY_RECHARGE_MS - ((now - lastEnergyAt) % ENERGY_RECHARGE_MS)
    : 0;

  return (
    <header className="w-full mx-auto flex items-center justify-between gap-1 px-1.5 py-0.5 rounded-[20px] bg-gradient-to-b from-[#FFFCF3]/88 via-[#F8EAD0]/80 to-[#ECD5AE]/78 backdrop-blur-[8px] border-2 border-white/80 shadow-[0_3px_0_rgba(110,72,34,0.26),0_5px_12px_rgba(47,30,18,0.16),inset_0_2px_0_rgba(255,255,255,0.98)]">
      {/* Glossy Level Shield + chunky XP bar */}
      <div className="flex items-center gap-1 shrink-0" title={`Рівень ${level} · ${xp}/${xpNeeded} XP`}>
        <div className="gloss-cap relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-b from-[#78D7FF] via-[#288AE2] to-[#135499] text-white font-display font-extrabold text-xs sm:text-sm tabular-nums shadow-[0_2.5px_0_#0D355E,0_0_8px_rgba(255,220,100,0.42)] border-2 border-[#FFE68C]">
          <span className="relative z-10 drop-shadow-[0_1.5px_0_#0D355E]">{level}</span>
        </div>
        <div className="hidden sm:flex flex-col w-9">
          <div className="h-2 rounded-full bg-[#3D2616]/40 overflow-hidden p-[1.5px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8BE6FF] via-[#3CA6FA] to-[#1F70C7] transition-all duration-300"
              style={{ width: `${xpPct}%` }}
            />
          </div>
          <span className="text-[7px] font-extrabold text-[#4A2E1B] tabular-nums leading-tight mt-0.5 text-center drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
            {xp}/{xpNeeded}
          </span>
        </div>
      </div>

      {/* Playducky signature overlapping glossy resource medallions */}
      <div className="flex items-center gap-1.5 sm:gap-2 tabular-nums pl-0.5">
        {/* Stars */}
        <button
          type="button"
          onClick={onOpenTown}
          className="relative flex items-center h-[24px] pl-3.5 pr-1.5 sm:pr-2 rounded-full bg-gradient-to-b from-[#FFFDF2] to-[#FCE9B0] border-2 border-[#DCA024] shadow-[0_2px_0_#9E6A0C,inset_0_1px_0_rgba(255,255,255,0.95)] hover:brightness-[1.03] active:translate-y-[1px] transition-all cursor-pointer shrink-0"
          title="Зірки пригоди — відкрити Глави"
        >
          <span className="gloss-cap absolute -left-1.5 top-1/2 -translate-y-1/2 w-[23px] h-[23px] rounded-full bg-gradient-to-b from-[#FFE97D] via-[#F7B924] to-[#D4830B] border-2 border-white shadow-[0_1.5px_0_#9A5C04,0_2px_4px_rgba(80,48,0,0.28)] flex items-center justify-center">
            <Star className="relative z-10 w-3 h-3 text-white fill-white drop-shadow-[0_1px_0_#9A5C04]" />
          </span>
          <span className="text-[11px] font-display font-extrabold text-[#4D3008] whitespace-nowrap leading-none">
            {stars}
          </span>
        </button>

        {/* Energy */}
        <button
          type="button"
          onClick={onOpenEnergy}
          className="relative flex items-center gap-0.5 h-[24px] pl-3.5 pr-0.5 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F7E9CF] border-2 border-[#D4AA68] shadow-[0_2px_0_#96703B,inset_0_1px_0_rgba(255,255,255,0.95)] hover:brightness-[1.03] active:translate-y-[1px] transition-all cursor-pointer shrink-0"
          title="Поповнити енергію"
        >
          <span className="gloss-cap absolute -left-1.5 top-1/2 -translate-y-1/2 w-[23px] h-[23px] rounded-full bg-gradient-to-b from-[#FFF07C] via-[#FFC524] to-[#E58E09] border-2 border-white shadow-[0_1.5px_0_#9A5804,0_2px_4px_rgba(80,48,0,0.28)] flex items-center justify-center">
            <Zap className="relative z-10 w-3 h-3 text-[#6E3602] fill-white drop-shadow-[0_0.5px_0_rgba(255,255,255,0.8)]" />
          </span>
          <div className="flex flex-col items-start leading-none">
            <span className="text-[11px] font-display font-extrabold text-[#3B2616] whitespace-nowrap">
              {energy}
            </span>
            {energyMissing && (
              <span className="text-[6.5px] font-bold text-[#8A6D4E] whitespace-nowrap leading-none">
                {formatCountdown(energyRemainingMs)}
              </span>
            )}
          </div>
          <span className="ml-0.5 w-3.5 h-3.5 rounded-full bg-gradient-to-b from-[#40E38C] to-[#159350] text-white flex items-center justify-center shrink-0 shadow-[0_1px_0_#0D6335] ring-1 ring-white/80">
            <Plus className="w-2.5 h-2.5 stroke-[3.5]" />
          </span>
        </button>

        {/* Playducky x1 / x2 Energy Boost toggle */}
        <button
          type="button"
          onClick={onToggleBoost}
          className={`gloss-cap h-[24px] px-1.5 rounded-full border-2 text-[10px] font-display font-extrabold tabular-nums active:translate-y-[1px] transition-all cursor-pointer shrink-0 whitespace-nowrap leading-none ${
            energyBoost === 2
              ? 'bg-gradient-to-b from-[#C084FC] via-[#8B5CF6] to-[#6D28D9] border-[#FFF3FF] text-white shadow-[0_2px_0_#3B0764,0_0_8px_rgba(139,92,246,0.45)]'
              : 'bg-gradient-to-b from-[#FFFFFF] to-[#F1E2CA] border-[#CCA36E] text-[#6E5132] shadow-[0_2px_0_#96703B] hover:brightness-[1.03]'
          }`}
          title={
            energyBoost === 2
              ? 'Режим ×2: генератор витрачає 2 енергії і створює предмети вищого рівня!'
              : 'Увімкнути прискорення ×2 для генераторів'
          }
        >
          <span className="relative z-10">×{energyBoost}</span>
        </button>

        {/* Coins */}
        <div
          className="relative flex items-center h-[24px] pl-3.5 pr-1.5 sm:pr-2 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9EDD4] border-2 border-[#D4AA68] shadow-[0_2px_0_#96703B,inset_0_1px_0_rgba(255,255,255,0.95)] shrink-0"
          title="Монети"
        >
          <span className="gloss-cap absolute -left-1.5 top-1/2 -translate-y-1/2 w-[23px] h-[23px] rounded-full bg-gradient-to-b from-[#FFE680] via-[#F2B129] to-[#C97B0E] border-2 border-white shadow-[0_1.5px_0_#8C5006,0_2px_4px_rgba(80,48,0,0.28)] flex items-center justify-center">
            <Coins className="relative z-10 w-3 h-3 text-[#6E3904]" />
          </span>
          <span className="text-[11px] font-display font-extrabold text-[#3B2616] whitespace-nowrap leading-none">
            {coins}
          </span>
        </div>

        {/* Gems (Playducky signature glossy pink gems!) */}
        <div
          className="relative flex items-center h-[24px] pl-3.5 pr-1.5 sm:pr-2 rounded-full bg-gradient-to-b from-[#FFF9FC] to-[#FBDCEE] border-2 border-[#E970AD] shadow-[0_2px_0_#AB306D,inset_0_1px_0_rgba(255,255,255,0.95)] shrink-0"
          title="Рожеві кристали"
        >
          <span className="gloss-cap absolute -left-1.5 top-1/2 -translate-y-1/2 w-[23px] h-[23px] rounded-full bg-gradient-to-b from-[#FF9AD0] via-[#EA3F94] to-[#B51867] border-2 border-white shadow-[0_1.5px_0_#7A0D44,0_2px_4px_rgba(120,16,68,0.3)] flex items-center justify-center">
            <Gem className="relative z-10 w-3 h-3 text-white fill-[#FFE0F0]/75 drop-shadow-[0_1px_0_#7A0D44]" />
          </span>
          <span className="text-[11px] font-display font-extrabold text-[#5C1338] whitespace-nowrap leading-none">
            {gems}
          </span>
        </div>
      </div>

      {/* Glossy utility buttons */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onTriggerHint}
          className="gloss-cap w-7 h-7 rounded-[10px] bg-gradient-to-b from-[#FFFDF2] to-[#FCE49A] border-2 border-[#DF9F20] shadow-[0_2px_0_#9E6A0C] hover:brightness-[1.04] active:translate-y-[1px] flex items-center justify-center text-[#9A6309] transition-all cursor-pointer"
          aria-label="Підказка пари"
          title="Знайти пару для злиття"
        >
          <Lightbulb className="relative z-10 w-3.5 h-3.5 fill-[#FDE047]" />
        </button>
        <button
          type="button"
          onClick={onToggleMute}
          className="gloss-cap w-7 h-7 rounded-[10px] bg-gradient-to-b from-[#FFFFFF] to-[#EFE0C8] border-2 border-[#C9A06C] shadow-[0_2px_0_#96703B] hover:brightness-[1.03] active:translate-y-[1px] flex items-center justify-center text-[#5B412C] transition-all cursor-pointer"
          aria-label={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
          title={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
        >
          {muted ? (
            <VolumeX className="relative z-10 w-3.5 h-3.5" />
          ) : (
            <Volume2 className="relative z-10 w-3.5 h-3.5" />
          )}
        </button>
        <button
          type="button"
          onClick={onOpenReset}
          className="gloss-cap w-7 h-7 rounded-[10px] bg-gradient-to-b from-[#FFFFFF] to-[#EFE0C8] border-2 border-[#C9A06C] shadow-[0_2px_0_#96703B] hover:from-[#FFF5F6] hover:to-[#F9DFE2] hover:border-[#D97A85] active:translate-y-[1px] flex items-center justify-center text-[#5B412C] hover:text-[#B93C4B] transition-all cursor-pointer"
          aria-label="Почати заново"
          title="Почати заново"
        >
          <RotateCcw className="relative z-10 w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
