import { Coins, Gem, Gift, Hand, Sparkles, Wrench, X, Zap } from 'lucide-react';

interface TutorialBannerProps {
  step: number; // 0..3 active steps, 4 completion reward
  onSkip: () => void;
  onClaimReward: () => void;
}

const STEPS: {
  title: string;
  description: string;
  icon: 'merge' | 'spawn' | 'order' | 'parts';
}[] = [
  {
    title: 'Злийте 2 однакові предмети',
    description: 'Перетягніть борошно на борошно — отримаєте тісто й перше замовлення!',
    icon: 'merge',
  },
  {
    title: 'Створіть новий предмет',
    description: 'Натисніть на Кошик пекаря, щоб дістати свіжий інгредієнт.',
    icon: 'spawn',
  },
  {
    title: 'Виконайте замовлення',
    description: 'Тисніть на зелену картку (або ×2 клік по предмету) — заробіть першу зірку!',
    icon: 'order',
  },
  {
    title: 'Зберіть деталь генератора',
    description: 'Злийте 2 сині деталі (Ч.1) біля Садового ящика, щоб відкрити шлях далі!',
    icon: 'parts',
  },
];

export function TutorialBanner({ step, onSkip, onClaimReward }: TutorialBannerProps) {
  if (step < 0 || step > 4) return null;

  if (step === 4) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-20px)] max-w-[404px] rounded-[22px] bg-gradient-to-b from-[#FFFDF4] via-[#FFF6D6] to-[#FBE3A2] border-3 border-[#E5B869] shadow-[0_12px_30px_rgba(47,30,18,0.34),0_4px_0_#A87212,inset_0_1.5px_0_rgba(255,255,255,0.95)] p-3 flex items-center justify-between gap-2.5 animate-item-spawn"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="gloss-cap w-10 h-10 rounded-xl bg-gradient-to-b from-[#34D982] to-[#179654] text-white flex items-center justify-center shrink-0 shadow-[0_2px_0_#0F6B3B] border border-[#9FF5C7] animate-gift-wiggle">
            <Gift className="relative z-10 w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-display font-extrabold text-xs sm:text-sm text-[#4A2E07] leading-tight">
              Навчання завершено!
            </div>
            <div className="flex items-center gap-2 mt-0.5 text-[10px] font-extrabold text-[#6B4A14] tabular-nums">
              <span className="flex items-center gap-0.5">
                <Coins className="w-3 h-3 text-[#D9822B]" />+25
              </span>
              <span className="flex items-center gap-0.5 text-[#A61C5E]">
                <Gem className="w-3 h-3 text-[#DB2777] fill-[#F472B6]/45" />+2
              </span>
              <span className="flex items-center gap-0.5">
                <Zap className="w-3 h-3 text-[#D9822B] fill-[#F5B727]" />+15
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClaimReward}
          className="gloss-cap px-3.5 py-2 rounded-xl bg-gradient-to-b from-[#34DE85] to-[#158F4F] hover:brightness-105 active:translate-y-[1px] text-white font-display font-extrabold text-xs shadow-[0_3px_0_#0E5C33] border border-[#9FF5C7] cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span className="relative z-10 drop-shadow-[0_1px_0_#0E5C33]">Забрати!</span>
        </button>
      </div>
    );
  }

  const cur = STEPS[step];
  const Icon =
    cur.icon === 'merge'
      ? Sparkles
      : cur.icon === 'spawn'
        ? Hand
        : cur.icon === 'order'
          ? Gift
          : Wrench;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-20px)] max-w-[404px] rounded-[22px] bg-gradient-to-b from-[#FFFDF9] via-[#FAF0DF] to-[#F3E1C2] border-3 border-[#E5B869] shadow-[0_12px_30px_rgba(47,30,18,0.32),0_4px_0_#A67830,inset_0_1.5px_0_rgba(255,255,255,0.95)] px-3 py-2 flex items-center gap-2.5 animate-item-spawn"
    >
      <div className="gloss-cap w-9 h-9 rounded-xl bg-gradient-to-b from-[#FFE675] via-[#F5B727] to-[#D98A0C] border-2 border-[#FFF4BD] text-[#4A2E07] flex items-center justify-center shrink-0 shadow-[0_2px_0_#A66908] animate-tut-bounce">
        <Icon className="relative z-10 w-4 h-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="gloss-cap px-1.5 py-0.5 rounded-full bg-gradient-to-b from-[#55B3FF] to-[#1D68B0] text-white text-[8px] font-extrabold leading-none tabular-nums shadow-xs">
            <span className="relative z-10">{step + 1}/4</span>
          </span>
          <span className="font-display font-extrabold text-xs text-[#3D2D22] truncate">
            {cur.title}
          </span>
        </div>
        <p className="text-[10.5px] font-semibold text-[#614935] leading-snug mt-0.5">
          {cur.description}
        </p>
        <div className="flex items-center gap-1 mt-1" aria-hidden="true">
          {[0, 1, 2, 3].map((dot) => (
            <span
              key={dot}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                dot < step
                  ? 'w-3.5 bg-[#20A362]'
                  : dot === step
                    ? 'w-5 bg-[#E0A324]'
                    : 'w-2 bg-[#DFCEB2]'
              }`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onSkip}
        className="w-7 h-7 rounded-full bg-[#EFE2CC] hover:bg-[#E4D1B4] border border-[#D4BA93] text-[#6E563F] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
        aria-label="Пропустити навчання"
        title="Пропустити навчання"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
