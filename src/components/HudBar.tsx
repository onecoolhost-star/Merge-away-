import { Coins, Gem, Plus, RotateCcw, Star, Volume2, VolumeX, Zap } from 'lucide-react';
import { ENERGY_RECHARGE_MS, getXpNeededForLevel } from '../game/catalog';

interface HudBarProps {
  level: number;
  xp: number;
  coins: number;
  gems: number;
  stars: number;
  energy: number;
  maxEnergy: number;
  lastEnergyAt: number;
  now: number;
  muted: boolean;
  onOpenEnergy: () => void;
  onOpenTown: () => void;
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
  lastEnergyAt,
  now,
  muted,
  onOpenEnergy,
  onOpenTown,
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
    <header className="w-full mx-auto flex items-center justify-between gap-1 px-0.5 py-0.5">
      {/* Level shield + tiny XP bar */}
      <div className="flex items-center gap-1 shrink-0" title={`Рівень ${level} · ${xp}/${xpNeeded} XP`}>
        <div className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-b from-[#459CE0] to-[#266FA8] text-white font-display font-extrabold text-xs sm:text-sm tabular-nums shadow-[0_2px_0_#1A4E78,inset_0_1px_0_rgba(255,255,255,0.45)] border border-[#1E5C8C]">
          {level}
        </div>
        <div className="hidden sm:flex flex-col w-9">
          <div className="h-1.5 rounded-full bg-[#3D2D22]/25 overflow-hidden p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#5BB8F7] to-[#2C7BB6] transition-all duration-300"
              style={{ width: `${xpPct}%` }}
            />
          </div>
          <span className="text-[7px] font-extrabold text-[#4E3D30] tabular-nums leading-tight mt-0.5 text-center">
            {xp}/{xpNeeded}
          </span>
        </div>
      </div>

      {/* Classic recessed game resource counters */}
      <div className="flex items-center gap-1 tabular-nums">
        {/* Stars */}
        <button
          type="button"
          onClick={onOpenTown}
          className="flex items-center gap-0.5 h-7 px-1.5 sm:px-2 rounded-full bg-[#FFFDF8] border-2 border-[#E6C574] shadow-[0_2px_0_#C7A049] hover:bg-[#FFF8E3] transition-colors cursor-pointer shrink-0"
          title="Зірки пригоди — відкрити Глави"
        >
          <Star className="w-3 h-3 text-[#D9822B] fill-[#F5B727] shrink-0" />
          <span className="text-[11px] font-extrabold text-[#3D2D22] whitespace-nowrap">
            {stars}
          </span>
        </button>

        {/* Energy */}
        <button
          type="button"
          onClick={onOpenEnergy}
          className="relative flex items-center gap-0.5 h-7 pl-1.5 pr-1 rounded-full bg-[#FFFDF8] border-2 border-[#DECDB2] shadow-[0_2px_0_#C7B394] hover:brightness-[0.98] transition-all cursor-pointer shrink-0"
          title="Поповнити енергію"
        >
          <Zap className="w-3 h-3 text-[#D9822B] fill-[#F9C42D] shrink-0" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[11px] font-extrabold text-[#3D2D22] whitespace-nowrap">
              {energy}
            </span>
            {energyMissing && (
              <span className="text-[7px] font-bold text-[#8A7562] whitespace-nowrap">
                {formatCountdown(energyRemainingMs)}
              </span>
            )}
          </div>
          <span className="ml-0.5 w-3.5 h-3.5 rounded-full bg-[#20A362] text-white flex items-center justify-center shrink-0">
            <Plus className="w-2.5 h-2.5 stroke-[3]" />
          </span>
        </button>

        {/* Coins */}
        <div
          className="flex items-center gap-0.5 h-7 px-1.5 sm:px-2 rounded-full bg-[#FFFDF8] border-2 border-[#DECDB2] shadow-[0_2px_0_#C7B394] shrink-0"
          title="Монети"
        >
          <Coins className="w-3 h-3 text-[#D9822B] shrink-0" />
          <span className="text-[11px] font-extrabold text-[#3D2D22] whitespace-nowrap">
            {coins}
          </span>
        </div>

        {/* Gems */}
        <div
          className="flex items-center gap-0.5 h-7 px-1.5 sm:px-2 rounded-full bg-[#FFFDF8] border-2 border-[#DECDB2] shadow-[0_2px_0_#C7B394] shrink-0"
          title="Кристали"
        >
          <Gem className="w-3 h-3 text-[#2C7BB6] shrink-0" />
          <span className="text-[11px] font-extrabold text-[#3D2D22] whitespace-nowrap">
            {gems}
          </span>
        </div>
      </div>

      {/* Tiny utility buttons */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onToggleMute}
          className="w-7 h-7 rounded-lg bg-[#FFFDF8] border-2 border-[#DECDB2] shadow-[0_2px_0_#C7B394] hover:bg-[#F5ECE0] flex items-center justify-center text-[#5B4B3E] transition-colors cursor-pointer"
          aria-label={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
          title={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={onOpenReset}
          className="w-7 h-7 rounded-lg bg-[#FFFDF8] border-2 border-[#DECDB2] shadow-[0_2px_0_#C7B394] hover:bg-[#FCECEE] flex items-center justify-center text-[#5B4B3E] hover:text-[#B93C4B] transition-colors cursor-pointer"
          aria-label="Почати заново"
          title="Почати заново"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
