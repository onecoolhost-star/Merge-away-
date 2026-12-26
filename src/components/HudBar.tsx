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
  infiniteEnergyUntil?: number;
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

function formatCompact(value: number): string {
  if (value >= 100000) return `${Math.round(value / 1000)}k`;
  if (value >= 10000) return `${(value / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(value);
}

const XP_RING_RADIUS = 15;
const XP_RING_CIRCUMFERENCE = 2 * Math.PI * XP_RING_RADIUS;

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
  infiniteEnergyUntil = 0,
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
  const xpPct = Math.min(100, Math.max(0, (xp / xpNeeded) * 100));
  const xpDashOffset = XP_RING_CIRCUMFERENCE * (1 - xpPct / 100);
  const infRemainingMs = Math.max(0, infiniteEnergyUntil - now);
  const isInfiniteEnergy = infRemainingMs > 0;
  const energyMissing = !isInfiniteEnergy && energy < maxEnergy;
  const energyRemainingMs = energyMissing
    ? ENERGY_RECHARGE_MS - ((now - lastEnergyAt) % ENERGY_RECHARGE_MS)
    : 0;

  return (
    <div className="@container w-full mx-auto">
      <header className="w-full flex items-center justify-between gap-[3px] @[360px]:gap-1 @[410px]:gap-1.5 px-1 @[360px]:px-1.5 py-[3px] rounded-[20px] bg-gradient-to-b from-[#FFFCF3]/88 via-[#F8EAD0]/80 to-[#ECD5AE]/78 backdrop-blur-[8px] border-2 border-white/80 shadow-[0_3px_0_rgba(110,72,34,0.26),0_5px_12px_rgba(47,30,18,0.16),inset_0_2px_0_rgba(255,255,255,0.98)]">
        {/* Glossy Level Shield with integrated XP progress ring (saves width on every screen) */}
        <div
          className="relative flex items-center justify-center w-[26px] h-[26px] @[360px]:w-[29px] @[360px]:h-[29px] @[410px]:w-[32px] @[410px]:h-[32px] shrink-0"
          title={`Рівень ${level} · ${xp}/${xpNeeded} XP (${Math.round(xpPct)}%)`}
        >
          <svg
            viewBox="0 0 36 36"
            className="w-full h-full -rotate-90 drop-shadow-[0_1px_1px_rgba(61,38,22,0.3)]"
            aria-hidden="true"
          >
            <circle
              cx="18"
              cy="18"
              r={XP_RING_RADIUS}
              fill="#4A2E1B"
              fillOpacity="0.28"
              stroke="#4A2E1B"
              strokeOpacity="0.32"
              strokeWidth="3.2"
            />
            <circle
              cx="18"
              cy="18"
              r={XP_RING_RADIUS}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray={XP_RING_CIRCUMFERENCE}
              strokeDashoffset={xpDashOffset}
              className="transition-[stroke-dashoffset] duration-300"
            />
          </svg>
          <div className="gloss-cap absolute inset-[3px] flex items-center justify-center rounded-full bg-gradient-to-b from-[#78D7FF] via-[#288AE2] to-[#135499] text-white font-display font-extrabold text-[10px] @[360px]:text-[11px] @[410px]:text-xs tabular-nums shadow-[0_1.5px_0_#0D355E,0_0_6px_rgba(255,220,100,0.42)] border-[1.5px] border-[#FFE68C]">
            <span className="relative z-10 leading-none drop-shadow-[0_1px_0_#0D355E]">{level}</span>
          </div>
        </div>

        {/* Playducky signature overlapping glossy resource medallions */}
        <div className="flex items-center justify-center gap-[3px] @[360px]:gap-[5px] @[410px]:gap-[7px] tabular-nums pl-1 @[360px]:pl-1.5 min-w-0 flex-1">
          {/* Stars */}
          <button
            type="button"
            onClick={onOpenTown}
            className="relative flex items-center h-[20px] @[360px]:h-[22px] @[410px]:h-[24px] pl-[12px] @[360px]:pl-[14px] @[410px]:pl-[16px] pr-[3px] @[360px]:pr-1 @[410px]:pr-1.5 rounded-full bg-gradient-to-b from-[#FFFDF2] to-[#FCE9B0] border-[1.5px] @[360px]:border-2 border-[#DCA024] shadow-[0_2px_0_#9E6A0C,inset_0_1px_0_rgba(255,255,255,0.95)] hover:brightness-[1.03] active:translate-y-[1px] transition-all cursor-pointer shrink-0"
            title={`Зірки пригоди: ${stars} — відкрити Глави`}
          >
            <span className="gloss-cap absolute -left-[4px] @[360px]:-left-[5px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] @[360px]:w-[19px] @[360px]:h-[19px] @[410px]:w-[21px] @[410px]:h-[21px] rounded-full bg-gradient-to-b from-[#FFE97D] via-[#F7B924] to-[#D4830B] border-[1.5px] border-white shadow-[0_1.5px_0_#9A5C04,0_2px_3px_rgba(80,48,0,0.28)] flex items-center justify-center">
              <Star className="relative z-10 w-[9.5px] h-[9.5px] @[360px]:w-[10.5px] @[360px]:h-[10.5px] @[410px]:w-[11px] @[410px]:h-[11px] text-white fill-white drop-shadow-[0_1px_0_#9A5C04]" />
            </span>
            <span className="text-[9.5px] @[360px]:text-[10px] @[410px]:text-[11px] font-display font-extrabold text-[#4D3008] whitespace-nowrap leading-none">
              {formatCompact(stars)}
            </span>
          </button>

          {/* Energy (glows cyan-gold with ∞ when Infinite Energy card is active!) */}
          <button
            type="button"
            onClick={onOpenEnergy}
            className={`relative flex items-center gap-[2px] h-[20px] @[360px]:h-[22px] @[410px]:h-[24px] pl-[12px] @[360px]:pl-[14px] @[410px]:pl-[16px] pr-[2px] @[410px]:pr-0.5 rounded-full border-[1.5px] @[360px]:border-2 hover:brightness-[1.03] active:translate-y-[1px] transition-all cursor-pointer shrink-0 ${
              isInfiniteEnergy
                ? 'bg-gradient-to-b from-[#ECFEFF] via-[#CFFAFE] to-[#A5F3FC] border-[#06B6D4] shadow-[0_2px_0_#0E7490,0_0_10px_rgba(34,211,238,0.5)]'
                : 'bg-gradient-to-b from-[#FFFFFF] to-[#F7E9CF] border-[#D4AA68] shadow-[0_2px_0_#96703B,inset_0_1px_0_rgba(255,255,255,0.95)]'
            }`}
            title={
              isInfiniteEnergy
                ? `Безкінечна енергія! Залишилось ${formatCountdown(infRemainingMs)}`
                : `Енергія: ${energy}/${maxEnergy} — поповнити`
            }
          >
            <span
              className={`gloss-cap absolute -left-[4px] @[360px]:-left-[5px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] @[360px]:w-[19px] @[360px]:h-[19px] @[410px]:w-[21px] @[410px]:h-[21px] rounded-full border-[1.5px] border-white flex items-center justify-center ${
                isInfiniteEnergy
                  ? 'bg-gradient-to-b from-[#67E8F9] via-[#06B6D4] to-[#0E7490] shadow-[0_1.5px_0_#155E75,0_0_8px_rgba(34,211,238,0.55)]'
                  : 'bg-gradient-to-b from-[#FFF07C] via-[#FFC524] to-[#E58E09] shadow-[0_1.5px_0_#9A5804,0_2px_3px_rgba(80,48,0,0.28)]'
              }`}
            >
              <Zap
                className={`relative z-10 w-[9.5px] h-[9.5px] @[360px]:w-[10.5px] @[360px]:h-[10.5px] @[410px]:w-[11px] @[410px]:h-[11px] fill-white ${
                  isInfiniteEnergy ? 'text-[#FFE066]' : 'text-[#6E3602]'
                }`}
              />
            </span>
            <div className="flex flex-col items-start leading-none">
              <span
                className={`text-[9.5px] @[360px]:text-[10px] @[410px]:text-[11px] font-display font-extrabold whitespace-nowrap ${
                  isInfiniteEnergy ? 'text-[#0E7490]' : 'text-[#3B2616]'
                }`}
              >
                {isInfiniteEnergy ? '∞' : energy}
              </span>
              {isInfiniteEnergy ? (
                <span className="text-[5.5px] @[360px]:text-[6px] @[410px]:text-[6.5px] font-extrabold text-[#0E7490] whitespace-nowrap leading-none">
                  {formatCountdown(infRemainingMs)}
                </span>
              ) : (
                energyMissing && (
                  <span className="text-[5.5px] @[360px]:text-[6px] @[410px]:text-[6.5px] font-bold text-[#8A6D4E] whitespace-nowrap leading-none">
                    {formatCountdown(energyRemainingMs)}
                  </span>
                )
              )}
            </div>
            <span className="w-[11px] h-[11px] @[360px]:w-[13px] @[360px]:h-[13px] @[410px]:w-[14px] @[410px]:h-[14px] rounded-full bg-gradient-to-b from-[#40E38C] to-[#159350] text-white flex items-center justify-center shrink-0 shadow-[0_1px_0_#0D6335] ring-1 ring-white/80">
              <Plus className="w-2 h-2 @[360px]:w-2.5 @[360px]:h-2.5 stroke-[3.5]" />
            </span>
          </button>

          {/* Playducky x1 / x2 Energy Boost toggle */}
          <button
            type="button"
            onClick={onToggleBoost}
            className={`gloss-cap h-[20px] @[360px]:h-[22px] @[410px]:h-[24px] px-[3px] @[360px]:px-[5px] @[410px]:px-1.5 rounded-full border-[1.5px] @[360px]:border-2 text-[9px] @[360px]:text-[9.5px] @[410px]:text-[10px] font-display font-extrabold tabular-nums active:translate-y-[1px] transition-all cursor-pointer shrink-0 whitespace-nowrap leading-none ${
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
            className="relative flex items-center h-[20px] @[360px]:h-[22px] @[410px]:h-[24px] pl-[12px] @[360px]:pl-[14px] @[410px]:pl-[16px] pr-[3px] @[360px]:pr-1 @[410px]:pr-1.5 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9EDD4] border-[1.5px] @[360px]:border-2 border-[#D4AA68] shadow-[0_2px_0_#96703B,inset_0_1px_0_rgba(255,255,255,0.95)] shrink-0"
            title={`Монети: ${coins}`}
          >
            <span className="gloss-cap absolute -left-[4px] @[360px]:-left-[5px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] @[360px]:w-[19px] @[360px]:h-[19px] @[410px]:w-[21px] @[410px]:h-[21px] rounded-full bg-gradient-to-b from-[#FFE680] via-[#F2B129] to-[#C97B0E] border-[1.5px] border-white shadow-[0_1.5px_0_#8C5006,0_2px_3px_rgba(80,48,0,0.28)] flex items-center justify-center">
              <Coins className="relative z-10 w-[9.5px] h-[9.5px] @[360px]:w-[10.5px] @[360px]:h-[10.5px] @[410px]:w-[11px] @[410px]:h-[11px] text-[#6E3904]" />
            </span>
            <span className="text-[9.5px] @[360px]:text-[10px] @[410px]:text-[11px] font-display font-extrabold text-[#3B2616] whitespace-nowrap leading-none">
              {formatCompact(coins)}
            </span>
          </div>

          {/* Gems (Playducky signature glossy pink gems!) */}
          <div
            className="relative flex items-center h-[20px] @[360px]:h-[22px] @[410px]:h-[24px] pl-[12px] @[360px]:pl-[14px] @[410px]:pl-[16px] pr-[3px] @[360px]:pr-1 @[410px]:pr-1.5 rounded-full bg-gradient-to-b from-[#FFF9FC] to-[#FBDCEE] border-[1.5px] @[360px]:border-2 border-[#E970AD] shadow-[0_2px_0_#AB306D,inset_0_1px_0_rgba(255,255,255,0.95)] shrink-0"
            title={`Рожеві кристали: ${gems}`}
          >
            <span className="gloss-cap absolute -left-[4px] @[360px]:-left-[5px] top-1/2 -translate-y-1/2 w-[17px] h-[17px] @[360px]:w-[19px] @[360px]:h-[19px] @[410px]:w-[21px] @[410px]:h-[21px] rounded-full bg-gradient-to-b from-[#FF9AD0] via-[#EA3F94] to-[#B51867] border-[1.5px] border-white shadow-[0_1.5px_0_#7A0D44,0_2px_3px_rgba(120,16,68,0.3)] flex items-center justify-center">
              <Gem className="relative z-10 w-[9.5px] h-[9.5px] @[360px]:w-[10.5px] @[360px]:h-[10.5px] @[410px]:w-[11px] @[410px]:h-[11px] text-white fill-[#FFE0F0]/75 drop-shadow-[0_1px_0_#7A0D44]" />
            </span>
            <span className="text-[9.5px] @[360px]:text-[10px] @[410px]:text-[11px] font-display font-extrabold text-[#5C1338] whitespace-nowrap leading-none">
              {formatCompact(gems)}
            </span>
          </div>
        </div>

        {/* Glossy utility buttons */}
        <div className="flex items-center gap-[2px] @[360px]:gap-[3px] @[410px]:gap-1 shrink-0">
          <button
            type="button"
            onClick={onTriggerHint}
            className="gloss-cap w-[21px] h-[21px] @[360px]:w-[24px] @[360px]:h-[24px] @[410px]:w-[26px] @[410px]:h-[26px] rounded-[7px] @[360px]:rounded-[8px] @[410px]:rounded-[9px] bg-gradient-to-b from-[#FFFDF2] to-[#FCE49A] border-[1.5px] @[360px]:border-2 border-[#DF9F20] shadow-[0_2px_0_#9E6A0C] hover:brightness-[1.04] active:translate-y-[1px] flex items-center justify-center text-[#9A6309] transition-all cursor-pointer"
            aria-label="Підказка пари"
            title="Знайти пару для злиття"
          >
            <Lightbulb className="relative z-10 w-[11px] h-[11px] @[360px]:w-3 @[360px]:h-3 @[410px]:w-3.5 @[410px]:h-3.5 fill-[#FDE047]" />
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            className="gloss-cap w-[21px] h-[21px] @[360px]:w-[24px] @[360px]:h-[24px] @[410px]:w-[26px] @[410px]:h-[26px] rounded-[7px] @[360px]:rounded-[8px] @[410px]:rounded-[9px] bg-gradient-to-b from-[#FFFFFF] to-[#EFE0C8] border-[1.5px] @[360px]:border-2 border-[#C9A06C] shadow-[0_2px_0_#96703B] hover:brightness-[1.03] active:translate-y-[1px] flex items-center justify-center text-[#5B412C] transition-all cursor-pointer"
            aria-label={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
            title={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
          >
            {muted ? (
              <VolumeX className="relative z-10 w-[11px] h-[11px] @[360px]:w-3 @[360px]:h-3 @[410px]:w-3.5 @[410px]:h-3.5" />
            ) : (
              <Volume2 className="relative z-10 w-[11px] h-[11px] @[360px]:w-3 @[360px]:h-3 @[410px]:w-3.5 @[410px]:h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenReset}
            className="gloss-cap w-[21px] h-[21px] @[360px]:w-[24px] @[360px]:h-[24px] @[410px]:w-[26px] @[410px]:h-[26px] rounded-[7px] @[360px]:rounded-[8px] @[410px]:rounded-[9px] bg-gradient-to-b from-[#FFFFFF] to-[#EFE0C8] border-[1.5px] @[360px]:border-2 border-[#C9A06C] shadow-[0_2px_0_#96703B] hover:from-[#FFF5F6] hover:to-[#F9DFE2] hover:border-[#D97A85] active:translate-y-[1px] flex items-center justify-center text-[#5B412C] hover:text-[#B93C4B] transition-all cursor-pointer"
            aria-label="Почати заново"
            title="Почати заново"
          >
            <RotateCcw className="relative z-10 w-[11px] h-[11px] @[360px]:w-3 @[360px]:h-3 @[410px]:w-3.5 @[410px]:h-3.5" />
          </button>
        </div>
      </header>
    </div>
  );
}
