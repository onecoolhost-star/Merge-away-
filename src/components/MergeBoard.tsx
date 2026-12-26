import { PointerEvent as ReactPointerEvent, useRef, useState } from 'react';
import { Crown, Flame, Lock, Zap } from 'lucide-react';
import { BOARD_COLS, BOARD_ROWS, GENERATORS, MAX_GEN_PART_LEVEL, MAX_GENERATOR_LEVEL, formatCooldown, getGeneratorStats, getMaxLevel, isBoosterChain } from '../game/catalog';
import { discoveryKey, getGeneratorIdForItem } from '../game/engine';
import { BoardItem, BurstParticle, FloatingFeedback, ItemCategory } from '../game/types';
import { ItemArtwork } from './ItemArtwork';

interface MergeBoardProps {
  board: (BoardItem | null)[];
  selectedIndex: number | null;
  neededKeys: Set<string>;
  readyOrderKeys?: Set<string>;
  neededGeneratorChains: Set<ItemCategory>;
  mergeCombo: number;
  orderStreak: number;
  particles: BurstParticle[];
  floaters: FloatingFeedback[];
  hintPair: [number, number] | null;
  tutorialHighlightIndices?: number[];
  feverMeter?: number;
  feverActive?: boolean;
  feverRemainingSec?: number;
  energyBoost: 1 | 2;
  frameGradient: string;
  frameShadow: string;
  gridBg: string;
  now: number;
  onSelectCell: (index: number) => void;
  onActivateCell: (index: number) => void;
  onMoveOrMerge: (fromIndex: number, toIndex: number) => void;
  onBoardDropOutside: (fromIndex: number) => void;
}

interface DragState {
  fromIndex: number;
  startX: number;
  startY: number;
  curX: number;
  curY: number;
  active: boolean;
  overIndex: number | null;
}

function CobwebOverlay() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    >
      {/* Soft frosted stone shroud for cozy locked vs open contrast */}
      <rect
        x="0.5"
        y="0.5"
        width="63"
        height="63"
        rx="10"
        fill="#5C5248"
        fillOpacity="0.38"
      />
      {/* Delicate Playducky woven spiderweb strands in corners */}
      <g stroke="#FFFDF8" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.88">
        <path d="M0 0 L22 22 M64 0 L42 22 M0 64 L22 42 M64 64 L42 42" strokeOpacity="0.72" />
        <path d="M12 0 Q12 12 0 12" />
        <path d="M22 0 Q19 19 0 22" strokeOpacity="0.65" />
        <path d="M31 0 Q27 27 0 31" strokeOpacity="0.35" />
        <path d="M52 0 Q52 12 64 12" />
        <path d="M42 0 Q45 19 64 22" strokeOpacity="0.65" />
        <path d="M0 52 Q12 52 12 64" />
        <path d="M0 42 Q19 45 22 64" strokeOpacity="0.65" />
        <path d="M64 52 Q52 52 52 64" />
        <path d="M64 42 Q45 45 42 64" strokeOpacity="0.65" />
      </g>
      {/* Soft recessed perimeter rim */}
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="10"
        fill="none"
        stroke="#463C32"
        strokeWidth="1.75"
        strokeOpacity="0.48"
      />
    </svg>
  );
}

function BubbleOverlay() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="absolute inset-0 w-full h-full pointer-events-none z-10 animate-bubble-shimmer"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ma-bubble-grad" cx="32%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
          <stop offset="48%" stopColor="#A6E9FF" stopOpacity="0.2" />
          <stop offset="78%" stopColor="#F0B5FF" stopOpacity="0.36" />
          <stop offset="94%" stopColor="#65D0FA" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.82" />
        </radialGradient>
      </defs>
      {/* Main iridescent soap sphere */}
      <circle
        cx="32"
        cy="32"
        r="27"
        fill="url(#ma-bubble-grad)"
        stroke="#FFFFFF"
        strokeOpacity="0.92"
        strokeWidth="2.1"
      />
      {/* Rainbow prism crescent rim */}
      <path
        d="M15 44 A21 21 0 0 0 49 44"
        fill="none"
        stroke="#F9A8D4"
        strokeOpacity="0.65"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Primary curved gloss reflection */}
      <ellipse
        cx="21"
        cy="19"
        rx="8"
        ry="4.2"
        transform="rotate(-34 21 19)"
        fill="#FFFFFF"
        fillOpacity="0.84"
      />
      {/* Secondary tiny specular dot & satellite soap droplets */}
      <circle cx="15" cy="27" r="2" fill="#FFFFFF" fillOpacity="0.75" />
      <circle cx="44" cy="43" r="2.8" fill="#FFFFFF" fillOpacity="0.55" />
      <circle cx="54" cy="14" r="3" fill="#B6ECFF" fillOpacity="0.72" stroke="#FFFFFF" strokeWidth="0.9" />
      <circle cx="10" cy="50" r="2.1" fill="#FBCFE8" fillOpacity="0.75" stroke="#FFFFFF" strokeWidth="0.8" />
    </svg>
  );
}

export function MergeBoard({
  board,
  selectedIndex,
  neededKeys,
  readyOrderKeys,
  neededGeneratorChains,
  mergeCombo,
  orderStreak,
  particles,
  floaters,
  hintPair,
  tutorialHighlightIndices = [],
  feverMeter = 0,
  feverActive = false,
  feverRemainingSec = 0,
  energyBoost,
  frameGradient,
  frameShadow,
  gridBg,
  now,
  onSelectCell,
  onActivateCell,
  onMoveOrMerge,
}: MergeBoardProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const lastTapRef = useRef<{ idx: number; time: number }>({ idx: -1, time: 0 });

  const findCellAtPoint = (clientX: number, clientY: number): number | null => {
    const grid = gridRef.current;
    if (!grid) return null;
    const rect = grid.getBoundingClientRect();
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return null;
    }
    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    const col = Math.min(BOARD_COLS - 1, Math.max(0, Math.floor(relX * BOARD_COLS)));
    const row = Math.min(BOARD_ROWS - 1, Math.max(0, Math.floor(relY * BOARD_ROWS)));
    return row * BOARD_COLS + col;
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>, index: number) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const item = board[index];
    if (!item) {
      onSelectCell(index);
      return;
    }

    // Always allow selecting locked or bubble items, but don't drag them
    if (item.locked || item.isBubble) {
      onSelectCell(index);
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({
      fromIndex: index,
      startX: e.clientX,
      startY: e.clientY,
      curX: e.clientX,
      curY: e.clientY,
      active: false,
      overIndex: index,
    });
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const dist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
    const active = drag.active || dist > 6;
    const overIndex = active ? findCellAtPoint(e.clientX, e.clientY) : drag.fromIndex;
    setDrag((prev) =>
      prev ? { ...prev, curX: e.clientX, curY: e.clientY, active, overIndex } : null
    );
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (drag.active) {
      const targetIndex = findCellAtPoint(e.clientX, e.clientY);
      if (targetIndex !== null && targetIndex !== drag.fromIndex) {
        onMoveOrMerge(drag.fromIndex, targetIndex);
      } else {
        onSelectCell(drag.fromIndex);
      }
    } else {
      const idx = drag.fromIndex;
      const item = board[idx];
      const t = Date.now();
      const isDouble = lastTapRef.current.idx === idx && t - lastTapRef.current.time < 400;
      const isAlreadySelected = selectedIndex === idx;
      lastTapRef.current = { idx, time: t };

      if (item && item.kind === 'generator' && !item.locked) {
        // Generators activate immediately on tap for snappy Android-style spawning!
        onSelectCell(idx);
        onActivateCell(idx);
      } else if (item && item.kind === 'bonus' && (isDouble || isAlreadySelected)) {
        onActivateCell(idx);
      } else if (
        item &&
        item.kind === 'item' &&
        !item.locked &&
        !item.isBubble &&
        isDouble &&
        readyOrderKeys?.has(discoveryKey(item.chainId, item.level))
      ) {
        onActivateCell(idx);
      } else {
        onSelectCell(idx);
      }
    }
    setDrag(null);
  };

  const isBoosterActionTarget = (source: BoardItem, target: BoardItem): boolean => {
    if (source.kind !== 'bonus' || !isBoosterChain(source.chainId) || source.level < 4) return false;
    if (source.locked || target.locked || target.isBubble) return false;
    if (source.chainId === 'boostUpgrade') {
      if (target.kind === 'item') return target.level < getMaxLevel(target.chainId);
      if (target.kind === 'generator') return target.level < MAX_GENERATOR_LEVEL;
      if (target.kind === 'genPart') return target.level < MAX_GEN_PART_LEVEL;
      return false;
    }
    if (source.chainId === 'boostRecharge') {
      if (target.kind !== 'generator') return false;
      const gid = getGeneratorIdForItem(target);
      const def = gid ? GENERATORS[gid] : null;
      const stats = def ? getGeneratorStats(def, target.level) : null;
      const maxC = stats?.maxCharges ?? def?.maxCharges ?? 0;
      return (target.charges ?? maxC) < maxC || Boolean(target.rechargeAt);
    }
    return false;
  };

  const canMergeWithDragged = (targetIndex: number): boolean => {
    if (!drag || !drag.active || drag.fromIndex === targetIndex) return false;
    const source = board[drag.fromIndex];
    const target = board[targetIndex];
    if (!source || !target) return false;
    if (source.isBubble || target.isBubble) return false;
    if (isBoosterActionTarget(source, target)) return true;
    if (source.kind === 'generator' || target.kind === 'generator') {
      return (
        source.kind === 'generator' &&
        target.kind === 'generator' &&
        !source.locked &&
        !target.locked &&
        source.chainId === target.chainId &&
        source.level === target.level &&
        source.level < MAX_GENERATOR_LEVEL
      );
    }
    const maxMerge =
      source.kind === 'genPart' ? MAX_GEN_PART_LEVEL : getMaxLevel(source.chainId) - 1;
    return (
      source.kind === target.kind &&
      source.chainId === target.chainId &&
      source.level === target.level &&
      source.level <= maxMerge
    );
  };

  const draggedItem = drag?.active ? board[drag.fromIndex] : null;
  const selectedItem =
    selectedIndex !== null && !drag?.active ? board[selectedIndex] : null;

  const unlockedMergeKeys = new Set<string>();
  const unlockedGenLevelCounts = new Map<string, number>();
  for (const c of board) {
    if (c && !c.locked && !c.isBubble && c.kind !== 'generator') {
      unlockedMergeKeys.add(`${c.kind}:${c.chainId}:${c.level}`);
    }
    if (c && !c.locked && c.kind === 'generator' && c.level < MAX_GENERATOR_LEVEL) {
      const k = `${c.chainId}:${c.level}`;
      unlockedGenLevelCounts.set(k, (unlockedGenLevelCounts.get(k) ?? 0) + 1);
    }
  }

  return (
    <div className="relative select-none w-full mx-auto">
      {/* Live Playducky Combo / Order Rush / Fever floating bezel pills (zero layout height) */}
      {(mergeCombo >= 2 || orderStreak >= 2 || feverActive) && (
        <div className="pointer-events-none absolute -top-2.5 inset-x-2.5 z-30 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            {feverActive && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#EC4899] to-[#8B5CF6] text-white text-[9px] font-display font-extrabold shadow-md ring-1.5 ring-white tabular-nums animate-fever-shimmer">
                ⚡ ПОРИВ {feverRemainingSec}с
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {mergeCombo >= 2 && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#DB2777] text-white text-[9px] font-display font-extrabold shadow-md ring-1.5 ring-white tabular-nums animate-item-spawn">
                <Flame className="w-2.5 h-2.5 fill-[#FDE047] text-[#FDE047]" />
                Комбо ×{mergeCombo}
              </span>
            )}
            {orderStreak >= 2 && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white text-[9px] font-display font-extrabold shadow-md ring-1.5 ring-white tabular-nums">
                🔥 Серія ×{orderStreak}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Harmonized Playducky carved wooden location tray */}
      <div
        className={`relative rounded-[20px] p-1.5 sm:p-2 border border-[#FFE9C2]/40 transition-all duration-500 ${
          feverActive ? 'ring-2 ring-[#FDE047] shadow-[0_0_24px_rgba(236,72,153,0.45)]' : ''
        }`}
        style={{
          backgroundImage: `repeating-linear-gradient(118deg, rgba(255,240,210,0.065) 0px, rgba(255,240,210,0.065) 6px, rgba(45,24,8,0.065) 6px, rgba(45,24,8,0.065) 13px), ${frameGradient}`,
          boxShadow: feverActive
            ? `${frameShadow}, 0 0 22px rgba(245, 158, 11, 0.5)`
            : frameShadow,
        }}
      >
        {/* Subtle Playducky Merge Fever surge meter embedded cleanly along top tray rim */}
        {(feverMeter > 0 || feverActive) && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[2px] left-5 right-5 h-[3.5px] rounded-full bg-black/28 overflow-hidden z-20 ring-1 ring-white/25"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                feverActive
                  ? 'w-full bg-gradient-to-r from-[#FFE066] via-[#EC4899] to-[#FFE066] animate-fever-shimmer'
                  : 'bg-gradient-to-r from-[#F59E0B] to-[#EC4899]'
              }`}
              style={feverActive ? undefined : { width: `${Math.min(100, feverMeter)}%` }}
            />
          </div>
        )}
        {/* Playducky crafted brass corner rivets with specular highlight dots */}
        <span aria-hidden="true" className="pointer-events-none absolute top-1 left-1 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFF6C2] via-[#D99F38] to-[#7D4F0C] shadow-[0_1px_1.5px_rgba(0,0,0,0.4)] ring-[0.75px] ring-[#FFE9B0]/60">
          <span className="absolute top-[1.5px] left-[2px] w-1 h-1 rounded-full bg-white/85" />
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFF6C2] via-[#D99F38] to-[#7D4F0C] shadow-[0_1px_1.5px_rgba(0,0,0,0.4)] ring-[0.75px] ring-[#FFE9B0]/60">
          <span className="absolute top-[1.5px] left-[2px] w-1 h-1 rounded-full bg-white/85" />
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFF6C2] via-[#D99F38] to-[#7D4F0C] shadow-[0_1px_1.5px_rgba(0,0,0,0.4)] ring-[0.75px] ring-[#FFE9B0]/60">
          <span className="absolute top-[1.5px] left-[2px] w-1 h-1 rounded-full bg-white/85" />
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFF6C2] via-[#D99F38] to-[#7D4F0C] shadow-[0_1px_1.5px_rgba(0,0,0,0.4)] ring-[0.75px] ring-[#FFE9B0]/60">
          <span className="absolute top-[1.5px] left-[2px] w-1 h-1 rounded-full bg-white/85" />
        </span>
        {/* Inner top bevel highlight across wooden tray lip */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2px] rounded-[18px] border border-[#FFF4D6]/35 shadow-[inset_0_2px_0_rgba(255,248,225,0.38),inset_0_-2px_0_rgba(38,20,8,0.32)] z-[1]"
        />
        <div
          ref={gridRef}
          className="relative z-[2] grid grid-cols-7 grid-rows-9 gap-[3px] rounded-[14px] p-1 sm:p-1.5 touch-none ring-2 ring-[#FFF1D4]/80 shadow-[inset_0_4px_10px_rgba(38,24,14,0.48),0_1px_0_rgba(255,248,228,0.5)] transition-colors duration-500 overflow-hidden"
          style={{
            backgroundColor: gridBg,
            backgroundImage:
              'radial-gradient(ellipse at 50% 0%, rgba(255,246,214,0.22) 0%, rgba(255,246,214,0) 65%)',
          }}
          role="grid"
          aria-label="Ігрова дошка злиття 7 на 9"
        >
          {board.map((item, idx) => {
            const row = Math.floor(idx / BOARD_COLS);
            const col = idx % BOARD_COLS;
            const isEven = (row + col) % 2 === 0;
            const isSelected = selectedIndex === idx && !drag?.active;
            const isDragSource = drag?.active && drag.fromIndex === idx;
            const isDragOver = drag?.active && drag.overIndex === idx && drag.fromIndex !== idx;
            const isMergeTarget = canMergeWithDragged(idx);
            const isBoosterTarget = Boolean(
              draggedItem && item && isBoosterActionTarget(draggedItem, item)
            );
            const isBoosterCard = Boolean(
              item && item.kind === 'bonus' && isBoosterChain(item.chainId)
            );
            const isReadyBooster = Boolean(isBoosterCard && item && item.level >= 4 && !item.locked && !item.isBubble);

            const isOrderNeeded =
              item &&
              !item.locked &&
              !item.isBubble &&
              item.kind === 'item' &&
              neededKeys.has(discoveryKey(item.chainId, item.level));

            const isReadyOrderItem = Boolean(
              item &&
                !item.locked &&
                !item.isBubble &&
                item.kind === 'item' &&
                readyOrderKeys?.has(discoveryKey(item.chainId, item.level))
            );

            const isHinted =
              Boolean(item) &&
              !drag?.active &&
              hintPair !== null &&
              (hintPair[0] === idx || hintPair[1] === idx);

            const isTutorialTarget =
              !drag?.active && tutorialHighlightIndices.includes(idx);

            const isTwinOfSelected = Boolean(
              selectedItem &&
                item &&
                idx !== selectedIndex &&
                !selectedItem.isBubble &&
                !item.isBubble &&
                selectedItem.kind === item.kind &&
                selectedItem.chainId === item.chainId &&
                selectedItem.level === item.level &&
                (selectedItem.kind === 'generator'
                  ? !selectedItem.locked && !item.locked && selectedItem.level < MAX_GENERATOR_LEVEL
                  : selectedItem.level <=
                    (selectedItem.kind === 'genPart'
                      ? MAX_GEN_PART_LEVEL
                      : getMaxLevel(selectedItem.chainId) - 1))
            );

            const isMaxLevelItem = Boolean(
              item &&
                !item.locked &&
                !item.isBubble &&
                item.kind === 'item' &&
                item.level === getMaxLevel(item.chainId)
            );

            const bubbleSec =
              item?.isBubble && item.bubbleExpiresAt
                ? Math.max(0, Math.ceil((item.bubbleExpiresAt - now) / 1000))
                : 0;

            const genId = item ? getGeneratorIdForItem(item) : null;
            const genDef = genId ? GENERATORS[genId] : null;
            const genStats = genDef && item?.kind === 'generator' ? getGeneratorStats(genDef, item.level) : null;
            const genEmpty =
              item && item.kind === 'generator' && !item.locked && (item.charges ?? 0) <= 0;
            const genCanMergePair = Boolean(
              item &&
                item.kind === 'generator' &&
                !item.locked &&
                item.level < MAX_GENERATOR_LEVEL &&
                (unlockedGenLevelCounts.get(`${item.chainId}:${item.level}`) ?? 0) >= 2
            );
            const rechargeRemainingMs =
              genEmpty && item?.rechargeAt ? Math.max(0, item.rechargeAt - now) : 0;
            const rechargeProgress =
              genEmpty && item?.rechargeAt && genStats
                ? Math.min(1, Math.max(0, 1 - (item.rechargeAt - now) / genStats.rechargeMs))
                : 0;

            const cellParticles = particles.filter((p) => p.cellIndex === idx);
            const cellFloaters = floaters.filter((f) => f.cellIndex === idx);
            const hopVars =
              item?.anim === 'spawn' && item.spawnFromIdx !== undefined
                ? ({
                    '--hop-x': `${((item.spawnFromIdx % BOARD_COLS) - col) * 108}%`,
                    '--hop-y': `${(Math.floor(item.spawnFromIdx / BOARD_COLS) - row) * 108}%`,
                  } as React.CSSProperties)
                : undefined;

            return (
              <div
                key={idx}
                className="relative aspect-square"
                role="gridcell"
              >
                <button
                  type="button"
                  onPointerDown={(e) => handlePointerDown(e, idx)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={() => setDrag(null)}
                  className={`relative w-full h-full rounded-[10px] sm:rounded-[12px] flex items-center justify-center transition-[transform,box-shadow,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.94] cursor-pointer ${
                    item?.kind === 'generator' && !item.locked ? 'overflow-visible z-[4]' : 'overflow-hidden'
                  } ${
                    isBoosterTarget && isDragOver
                      ? draggedItem?.chainId === 'boostUpgrade'
                        ? 'ring-3 ring-[#7C3AED] bg-[#EDE9FE] scale-105 z-10'
                        : 'ring-3 ring-[#0891B2] bg-[#CFFAFE] scale-105 z-10'
                      : isMergeTarget && isDragOver
                        ? 'ring-3 ring-[#10B981] bg-[#CCF5DF] scale-105 z-10'
                        : item?.locked
                          ? `bg-[#8F877D]${isTwinOfSelected ? ' ring-2.5 ring-[#20A362] z-[5]' : ''}`
                          : isSelected
                            ? 'ring-2.5 ring-[#16A360] bg-[#EAFBF2] z-10'
                            : isTwinOfSelected
                              ? 'ring-2 ring-[#20A362]/75 bg-[#EAFBF2] z-[5]'
                              : isDragOver
                                ? 'ring-2 ring-[#E09B3D] bg-[#FFF4DC]'
                                : isHinted
                                  ? 'ring-2.5 ring-[#F5B727] bg-[#FFF6DA]'
                                  : item?.isBubble
                                    ? 'bg-[#E2F5FD] ring-1 ring-[#78C7E8]'
                                    : isBoosterCard && item
                                      ? item.level >= 4
                                        ? item.chainId === 'boostEnergy'
                                          ? 'bg-gradient-to-b from-[#ECFEFF] via-[#A5F3FC] to-[#38BDF8] ring-2 ring-[#0284C7] border-b-2 border-[#0369A1]'
                                          : item.chainId === 'boostRecharge'
                                            ? 'bg-gradient-to-b from-[#ECFDF5] via-[#A7F3D0] to-[#34D399] ring-2 ring-[#059669] border-b-2 border-[#047857]'
                                            : 'bg-gradient-to-b from-[#F5F3FF] via-[#DDD6FE] to-[#A78BFA] ring-2 ring-[#7C3AED] border-b-2 border-[#5B21B6]'
                                        : item.chainId === 'boostEnergy'
                                          ? 'bg-gradient-to-b from-[#F0FDFF] to-[#CCF3FC] ring-1 ring-[#38BDF8] hover:brightness-[0.98]'
                                          : item.chainId === 'boostRecharge'
                                            ? 'bg-gradient-to-b from-[#F0FDF7] to-[#C8F5DE] ring-1 ring-[#34D399] hover:brightness-[0.98]'
                                            : 'bg-gradient-to-b from-[#F7F4FF] to-[#E3DBFD] ring-1 ring-[#A78BFA] hover:brightness-[0.98]'
                                      : item?.kind === 'generator'
                                        ? energyBoost === 2 && !genEmpty
                                          ? 'bg-gradient-to-b from-[#FAF5FF] to-[#EAD8FD] ring-2 ring-[#8B5CF6] border-b-2 border-[#6D28D9]'
                                          : item.level >= 5
                                            ? 'bg-gradient-to-b from-[#FFFDF0] via-[#FDE68A] to-[#F59E0B] ring-2 ring-[#D97706] border-b-2 border-[#92400E]'
                                            : item.level === 4
                                              ? 'bg-gradient-to-b from-[#FBF5FF] via-[#E9D5FF] to-[#C084FC] ring-2 ring-[#7C3AED] border-b-2 border-[#5B21B6]'
                                              : item.level === 3
                                                ? 'bg-gradient-to-b from-[#F0FFF7] via-[#BBF7D0] to-[#6EE7B7] ring-2 ring-[#16A360] border-b-2 border-[#0F6B3B]'
                                                : item.level === 2
                                                  ? 'bg-gradient-to-b from-[#FFFBE6] via-[#FDE68A] to-[#F6C445] ring-2 ring-[#C98216] border-b-2 border-[#9A5B0B]'
                                                  : 'bg-gradient-to-b from-[#FFFDF2] via-[#FDF0C8] to-[#F4D891] ring-2 ring-[#D49A3A] border-b-2 border-[#AE721D]'
                                        : item?.kind === 'genPart'
                                          ? item.level >= MAX_GEN_PART_LEVEL
                                            ? 'bg-gradient-to-b from-[#FFFBEB] to-[#FDE68A] ring-1.5 ring-[#EAB308] hover:brightness-[0.98]'
                                            : item.level === 2
                                              ? 'bg-gradient-to-b from-[#FFF9EB] to-[#F5DFB5] ring-1 ring-[#D49A3A] hover:brightness-[0.98]'
                                              : 'bg-gradient-to-b from-[#F4F9FF] to-[#DDEAFD] ring-1 ring-[#80B5E3] hover:brightness-[0.98]'
                                          : isReadyOrderItem
                                            ? 'bg-gradient-to-b from-[#F0FFF6] via-[#DDF9E9] to-[#C2F0D6] ring-2 ring-[#1BA862] hover:brightness-[1.02]'
                                            : item && item.kind === 'item' && item.level >= 5
                                              ? 'bg-gradient-to-b from-[#FFFDF5] to-[#FCECC2] hover:brightness-[0.98]'
                                              : isEven
                                                ? 'bg-gradient-to-b from-[#FFFEFA] via-[#FAF0DC] to-[#F2DFBE] hover:brightness-[0.985]'
                                                : 'bg-gradient-to-b from-[#F5E4C8] via-[#EBD3AD] to-[#DEC295] hover:brightness-[0.985]'
                  } ${
                    isTutorialTarget
                      ? 'ring-3 ring-[#F59E0B] shadow-[0_0_0_3px_rgba(255,224,102,0.85)] z-20'
                      : isBoosterTarget && !isDragOver
                        ? draggedItem?.chainId === 'boostUpgrade'
                          ? 'ring-2.5 ring-[#7C3AED]'
                          : 'ring-2.5 ring-[#0891B2]'
                        : isMergeTarget && !(isMergeTarget && isDragOver)
                          ? 'ring-2.5 ring-[#10B981]'
                          : ''
                  } ${
                    item?.anim === 'shake' ? 'animate-cell-shake' : ''
                  }`}
                  style={{
                    boxShadow: item?.locked
                      ? 'inset 0 2px 6px rgba(32,26,20,0.48), inset 0 -1px 0 rgba(255,245,230,0.12)'
                      : item?.kind === 'generator'
                        ? '0 2.5px 6px rgba(72,46,20,0.3), inset 0 2px 0 rgba(255,255,255,0.95)'
                        : isReadyOrderItem
                          ? '0 0 0 1px rgba(27,168,98,0.32), inset 0 2px 0 rgba(255,255,255,0.96), inset 0 -1.5px 0 rgba(17,117,67,0.2)'
                          : isEven
                            ? 'inset 0 2px 0 rgba(255,255,255,0.96), inset 0 -1.5px 0 rgba(140,104,64,0.18)'
                            : 'inset 0 1.5px 0 rgba(255,252,240,0.78), inset 0 -1.5px 0 rgba(122,88,52,0.24)',
                  }}
                  aria-label={
                    item
                      ? `${item.chainId} рівень ${item.level}${
                          item.locked ? ' (заблоковано)' : item.isBubble ? ' (бульбашка)' : ''
                        }`
                      : 'Порожня клітинка'
                  }
                >
                  {item && !isDragSource && (
                    <div
                      style={hopVars}
                      className={`relative flex items-center justify-center ${
                        item.kind === 'generator'
                          ? 'w-[114%] h-[114%] -translate-y-[4%] pointer-events-none'
                          : 'w-[86%] h-[86%]'
                      } ${
                        item.anim === 'spawn'
                          ? 'animate-item-spawn'
                          : item.anim === 'merge'
                            ? 'animate-item-merge'
                            : item.anim === 'press'
                              ? 'animate-gen-press'
                              : item.anim === 'settle'
                                ? 'animate-item-settle'
                                : item.isBubble
                                  ? 'animate-bubble-float'
                                  : isHinted
                                    ? 'animate-hint-breathe'
                                    : ''
                      } ${item.locked ? 'opacity-60 grayscale-[0.72] brightness-90' : ''} ${
                        genEmpty ? 'opacity-65' : ''
                      }`}
                    >
                      {/* Soft radiant mint spotlight halo behind ready-order items */}
                      {isReadyOrderItem && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[-10%] rounded-full bg-[radial-gradient(circle,rgba(52,217,130,0.52)_0%,rgba(52,217,130,0)_72%)] animate-ready-halo"
                        />
                      )}
                      {/* Subtle rotating golden sunburst aura behind high-tier items (Lv 6+) & upgraded generators (Lv 4–5) */}
                      {((item.kind === 'item' && !item.locked && !item.isBubble && item.level >= 6) ||
                        (item.kind === 'generator' && !item.locked && item.level >= 4)) && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[-18%] rounded-full opacity-55 animate-sunburst-spin"
                          style={{
                            background:
                              'conic-gradient(from 0deg, rgba(255,224,102,0.5) 0deg 22deg, transparent 22deg 45deg, rgba(255,224,102,0.5) 45deg 67deg, transparent 67deg 90deg, rgba(255,224,102,0.5) 90deg 112deg, transparent 112deg 135deg, rgba(255,224,102,0.5) 135deg 157deg, transparent 157deg 180deg, rgba(255,224,102,0.5) 180deg 202deg, transparent 202deg 225deg, rgba(255,224,102,0.5) 225deg 247deg, transparent 247deg 270deg, rgba(255,224,102,0.5) 270deg 292deg, transparent 292deg 315deg, rgba(255,224,102,0.5) 315deg 337deg, transparent 337deg 360deg)',
                          }}
                        />
                      )}
                      {/* Soft 2.5D tabletop contact shadow beneath unlocked item artwork */}
                      {!item.locked && !item.isBubble && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[66%] h-[16%] rounded-full bg-[#4F3218]/18 blur-[1.2px]"
                        />
                      )}
                      <ItemArtwork
                        kind={item.kind}
                        chainId={item.chainId}
                        level={item.level}
                        className={`relative z-[1] ${
                          item.isBubble
                            ? 'w-[76%] h-[76%] drop-shadow-[0_2px_2px_rgba(47,38,31,0.18)]'
                            : item.kind === 'generator'
                              ? 'w-full h-full drop-shadow-[0_4px_5px_rgba(47,32,20,0.34)]'
                              : 'w-full h-full drop-shadow-[0_2px_2px_rgba(47,38,31,0.18)]'
                        }`}
                      />

                      {/* Order-ready checkmark highlight (bright pulsing emerald for double-tap turn-in!) */}
                      {(isOrderNeeded || isReadyOrderItem) && (
                        <span
                          className={`absolute -top-0.5 -right-0.5 z-20 w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full text-white flex items-center justify-center text-[10px] font-extrabold shadow-sm ring-1.5 ring-white ${
                            isReadyOrderItem
                              ? 'bg-gradient-to-b from-[#34D982] to-[#158F4F] animate-order-pulse'
                              : 'bg-[#1B8A5A]'
                          }`}
                          title={
                            isReadyOrderItem
                              ? 'Замовлення готове! Подвійний клік — здати'
                              : 'Потрібно для замовлення'
                          }
                        >
                          ✓
                        </span>
                      )}

                      {/* Golden crown badge for max-level items */}
                      {isMaxLevelItem && (
                        <span
                          className="absolute -top-0.5 -left-0.5 w-4 h-4 rounded-full bg-gradient-to-b from-[#FDE047] to-[#EAB308] text-[#713F12] flex items-center justify-center shadow-sm ring-1 ring-white z-10"
                          title="Максимальний рівень!"
                        >
                          <Crown className="w-2.5 h-2.5 fill-current" />
                        </span>
                      )}

                      {/* Generator level star badge (bottom-left) + merge-ready arrow (top-right) */}
                      {item.kind === 'generator' && !item.locked && (
                        <span
                          className={`absolute bottom-0 left-0 z-20 px-1 py-0.5 rounded-full text-[7.5px] sm:text-[8.5px] font-extrabold leading-none shadow-sm ring-1 ring-white tabular-nums ${
                            item.level >= 5
                              ? 'bg-gradient-to-b from-[#FFE066] to-[#D97706] text-[#4A2E07]'
                              : item.level === 4
                                ? 'bg-gradient-to-b from-[#C084FC] to-[#7C3AED] text-white'
                                : item.level === 3
                                  ? 'bg-gradient-to-b from-[#34D399] to-[#059669] text-white'
                                  : item.level === 2
                                    ? 'bg-gradient-to-b from-[#FDE68A] to-[#D97706] text-[#4A2E07]'
                                    : 'bg-[#FFFDF8]/95 border border-[#D4B890] text-[#6E5132]'
                          }`}
                          title={`Рівень генератора: ${item.level}/${MAX_GENERATOR_LEVEL}`}
                        >
                          ★{item.level}
                        </span>
                      )}
                      {genCanMergePair && (
                        <span
                          className="absolute -top-0.5 -right-0.5 z-20 w-4 h-4 rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-[#4A2E07] flex items-center justify-center text-[9px] font-extrabold shadow-sm ring-1.5 ring-white animate-tut-bounce"
                          title="Злийте 2 однакові генератори для підвищення рівня!"
                        >
                          ▲
                        </span>
                      )}

                      {/* Order-source indicator dot for active generators */}
                      {item.kind === 'generator' &&
                        !item.locked &&
                        !genEmpty &&
                        neededGeneratorChains.has(item.chainId as ItemCategory) && (
                          <span
                            className="absolute -top-0.5 -left-0.5 z-20 w-4 h-4 rounded-full bg-gradient-to-b from-[#34D399] to-[#059669] text-white flex items-center justify-center text-[9px] font-extrabold shadow-sm ring-1.5 ring-white animate-pulse"
                            title="Потрібно для активного замовлення!"
                          >
                            !
                          </span>
                        )}

                      {/* Generator lightning charge badge + circular recharge ring */}
                      {item.kind === 'generator' && !item.locked && (
                        <>
                          {genEmpty && (
                            <svg
                              viewBox="0 0 36 36"
                              className="pointer-events-none absolute inset-0 m-auto w-7 h-7 sm:w-8 sm:h-8 -rotate-90 z-10 drop-shadow-sm"
                              aria-hidden="true"
                            >
                              <circle
                                cx="18"
                                cy="18"
                                r="14"
                                fill="#3B260F"
                                fillOpacity="0.65"
                                stroke="#FFFFFF"
                                strokeOpacity="0.3"
                                strokeWidth="3.5"
                              />
                              <circle
                                cx="18"
                                cy="18"
                                r="14"
                                fill="none"
                                stroke="#FFCA28"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeDasharray={2 * Math.PI * 14}
                                strokeDashoffset={2 * Math.PI * 14 * (1 - rechargeProgress)}
                              />
                            </svg>
                          )}
                          <span
                            className={`absolute -bottom-0.5 -right-0.5 z-20 flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] sm:text-[10px] font-extrabold leading-none shadow-md ring-2 ring-white tabular-nums ${
                              genEmpty
                                ? 'bg-[#5E4738] text-[#F5EFE4]'
                                : energyBoost === 2
                                  ? 'bg-gradient-to-b from-[#C084FC] to-[#7C3AED] text-white'
                                  : 'bg-[#FFCA28] text-[#3B260F]'
                            }`}
                          >
                            {genEmpty ? (
                              formatCooldown(rechargeRemainingMs)
                            ) : (
                              <>
                                <Zap className="w-2.5 h-2.5 fill-current" />
                                {item.charges ?? genStats?.maxCharges ?? genDef?.maxCharges}
                              </>
                            )}
                          </span>
                        </>
                      )}

                      {/* Twinkling sparkle accents on ready unlocked generators */}
                      {item.kind === 'generator' && !item.locked && !genEmpty && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#FFE066] animate-gen-sparkle"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-1.5 left-0.5 w-1 h-1 rounded-full bg-[#FFF7B2] shadow-[0_0_3px_#F5B727] animate-gen-sparkle"
                            style={{ animationDelay: '0.9s' }}
                          />
                        </>
                      )}

                      {/* Color-coded glossy tier pill for items, bonuses, boosters & generator parts */}
                      {item.kind !== 'generator' && !item.locked && !item.isBubble && (
                        <span
                          className={`absolute bottom-0 left-0 text-[8.5px] sm:text-[9.5px] font-extrabold leading-none px-1 py-0.5 rounded-full border shadow-[0_1px_1px_rgba(0,0,0,0.14)] tabular-nums ${
                            isBoosterCard
                              ? item.level >= 4
                                ? item.chainId === 'boostEnergy'
                                  ? 'bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border-[#FFF59D] text-white'
                                  : item.chainId === 'boostRecharge'
                                    ? 'bg-gradient-to-b from-[#34D399] to-[#059669] border-[#FFF59D] text-white'
                                    : 'bg-gradient-to-b from-[#A78BFA] to-[#7C3AED] border-[#FFF59D] text-white'
                                : item.chainId === 'boostEnergy'
                                  ? 'bg-gradient-to-b from-[#CFFAFE] to-[#67E8F9] border-[#0891B2] text-[#155E75]'
                                  : item.chainId === 'boostRecharge'
                                    ? 'bg-gradient-to-b from-[#D1FAE5] to-[#6EE7B7] border-[#059669] text-[#065F46]'
                                    : 'bg-gradient-to-b from-[#EDE9FE] to-[#C4B5FD] border-[#7C3AED] text-[#4C1D95]'
                              : item.kind === 'genPart'
                                ? item.level >= MAX_GEN_PART_LEVEL
                                  ? 'bg-gradient-to-b from-[#FDE047] to-[#EAB308] border-[#A16207] text-[#422006]'
                                  : 'bg-gradient-to-b from-[#DBEAFE] to-[#93C5FD] border-[#2563EB] text-[#1E3A8A]'
                                : item.level >= 11
                                  ? 'bg-gradient-to-b from-[#FF8FA3] via-[#E11D48] to-[#9F1239] border-[#FFE066] text-white'
                                  : item.level >= 9
                                    ? 'bg-gradient-to-b from-[#C4B5FD] to-[#7C3AED] border-[#4C1D95] text-white'
                                    : item.level >= 7
                                      ? 'bg-gradient-to-b from-[#FFE57F] to-[#F5B727] border-[#B87D0E] text-[#4A2E07]'
                                      : item.level >= 5
                                        ? 'bg-gradient-to-b from-[#FCE1EE] to-[#F5B2D3] border-[#C95C91] text-[#6E1A45]'
                                        : item.level >= 3
                                          ? 'bg-gradient-to-b from-[#E1F3FF] to-[#BAE1FA] border-[#5CA0D1] text-[#1A4B75]'
                                          : 'bg-[#FFFDF8]/95 border-[#D6C2A3] text-[#4F3E30]'
                          }`}
                        >
                          {isBoosterCard
                            ? item.level >= 4
                              ? item.chainId === 'boostEnergy'
                                ? '∞'
                                : item.chainId === 'boostRecharge'
                                  ? '↻'
                                  : '▲'
                              : `Ч.${item.level}`
                            : item.kind === 'genPart'
                              ? `Ч.${item.level}`
                              : item.level}
                        </span>
                      )}
                      {isReadyBooster && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-0.5 -right-0.5 z-20 w-3.5 h-3.5 rounded-full bg-gradient-to-b from-[#FFF7B2] to-[#F59E0B] text-[#4A2E07] flex items-center justify-center text-[8px] font-extrabold shadow-sm ring-1 ring-white animate-gen-sparkle"
                        >
                          ✦
                        </span>
                      )}
                      {item.kind === 'genPart' &&
                        !item.locked &&
                        item.level >= MAX_GEN_PART_LEVEL && (
                          <span
                            className="absolute -top-0.5 -right-0.5 z-20 px-1 py-0.5 rounded-full bg-gradient-to-b from-[#EC4899] to-[#DB2777] text-white text-[7.5px] font-extrabold leading-none shadow-sm ring-1 ring-white animate-pulse"
                            title="Злийте 2 частини 3/3, щоб зібрати генератор!"
                          >
                            ⚡
                          </span>
                        )}
                    </div>
                  )}

                  {/* Bonus bubble overlay + gem price tag + countdown badge */}
                  {item?.isBubble && (
                    <>
                      <BubbleOverlay />
                      <span className="absolute top-0 right-0 z-20 px-1 py-0.5 rounded-full bg-gradient-to-b from-[#F472B6] to-[#DB2777] text-white text-[7px] font-extrabold leading-none shadow-sm ring-1 ring-white tabular-nums">
                        💎{item.bubbleGemCost ?? 2}
                      </span>
                      <span className="absolute bottom-0.5 right-0.5 z-20 px-1 py-0.5 rounded-full bg-[#2489B8] text-white text-[8px] font-extrabold leading-none shadow-sm ring-1 ring-white tabular-nums">
                        {bubbleSec}с
                      </span>
                    </>
                  )}

                  {/* Dusty / cobwebbed locked overlay */}
                  {item?.locked && (
                    <>
                      <CobwebOverlay />
                      {item.kind !== 'generator' &&
                        unlockedMergeKeys.has(`${item.kind}:${item.chainId}:${item.level}`) && (
                          <>
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-[2px] z-10 rounded-[9px] ring-2 ring-[#34D982]/85 animate-ready-halo"
                            />
                            <span
                              className="absolute top-0.5 right-0.5 z-20 px-1 py-0.5 rounded-full bg-gradient-to-b from-[#34D982] to-[#169653] text-white text-[8px] font-extrabold leading-none shadow-sm ring-1 ring-white animate-pulse"
                              title="У вас є такий самий предмет — злийте, щоб звільнити!"
                            >
                              ✦
                            </span>
                          </>
                        )}
                      {(item.kind === 'generator' ||
                        (item.kind === 'genPart' &&
                          !unlockedMergeKeys.has(`${item.kind}:${item.chainId}:${item.level}`))) && (() => {
                        const unlockLv =
                          item.kind === 'generator'
                            ? genDef?.unlockLevel
                            : GENERATORS[`gen_${item.chainId}` as keyof typeof GENERATORS]?.unlockLevel;
                        if (!unlockLv) return null;
                        return (
                          <span
                            className="absolute bottom-0.5 right-0.5 z-20 flex items-center gap-0.5 rounded-full bg-[#3A4D6B] text-[#FFF8E6] px-1.5 py-0.5 text-[8px] sm:text-[9px] font-extrabold leading-none shadow-md ring-1.5 ring-[#DCE9F7] tabular-nums"
                            title={`Відкриється на рівні ${unlockLv}`}
                          >
                            <Lock className="w-2.5 h-2.5 shrink-0" />
                            {unlockLv}
                          </span>
                        );
                      })()}
                    </>
                  )}
                </button>

                {/* Playducky pulsing corner-bracket selection reticle */}
                {isSelected && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[2px] z-20 animate-select-breathe"
                  >
                    <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-[3px] border-l-[3px] border-[#FFFFFF] rounded-tl-[6px] drop-shadow-[0_1px_1px_rgba(20,120,70,0.85)]" />
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-[3px] border-r-[3px] border-[#FFFFFF] rounded-tr-[6px] drop-shadow-[0_1px_1px_rgba(20,120,70,0.85)]" />
                    <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-[3px] border-l-[3px] border-[#FFFFFF] rounded-bl-[6px] drop-shadow-[0_1px_1px_rgba(20,120,70,0.85)]" />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-[3px] border-r-[3px] border-[#FFFFFF] rounded-br-[6px] drop-shadow-[0_1px_1px_rgba(20,120,70,0.85)]" />
                  </div>
                )}

                {/* Bouncing golden tutorial pointer arrow */}
                {isTutorialTarget && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] border-2 border-white shadow-md text-[#4A2E07] text-[9px] font-extrabold leading-none animate-tut-bounce"
                  >
                    ▼
                  </span>
                )}

                {/* Expanding dual Playducky merge shockwave rings */}
                {item?.anim === 'merge' && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0.5 rounded-full border-3 border-[#34D399] z-20 animate-merge-ring"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1.5 rounded-full border-2 border-[#FFE066] z-20 animate-merge-ring"
                      style={{ animationDelay: '70ms' }}
                    />
                  </>
                )}

                {/* Particle bursts */}
                {cellParticles.map((p) => (
                  <span
                    key={p.id}
                    className="pointer-events-none absolute left-1/2 top-1/2 rounded-full z-30 animate-particle-burst"
                    style={
                      {
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        '--dx': `${p.dx}px`,
                        '--dy': `${p.dy}px`,
                      } as React.CSSProperties
                    }
                  />
                ))}

                {/* Floating +N feedback */}
                {cellFloaters.map((f) => (
                  <span
                    key={f.id}
                    className="pointer-events-none absolute left-1/2 top-1/4 z-40 whitespace-nowrap font-display font-bold text-xs sm:text-sm drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)] animate-float-up"
                    style={{ color: f.color }}
                  >
                    {f.text}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Smooth GPU-composited floating drag ghost with Playducky tilt, drop shadow & level badge */}
      {drag?.active && draggedItem && (() => {
        const tilt = Math.max(-14, Math.min(14, (drag.curX - drag.startX) * 0.12));
        return (
          <div
            className="fixed top-0 left-0 pointer-events-none z-50 w-16 h-16 will-change-transform"
            style={{
              transform: `translate3d(${drag.curX - 32}px, ${drag.curY - 36}px, 0) scale(1.16) rotate(${tilt}deg)`,
            }}
          >
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-3 rounded-full bg-[#3B2410]/32 blur-[3px]"
            />
            <ItemArtwork
              kind={draggedItem.kind}
              chainId={draggedItem.chainId}
              level={draggedItem.level}
              className="relative z-[1] w-full h-full drop-shadow-[0_10px_14px_rgba(47,34,20,0.28)]"
            />
            <span className="absolute -bottom-0.5 -left-0.5 z-[2] px-1 py-0.5 rounded-full bg-[#FFFDF8] border border-[#D4B488] text-[9px] font-extrabold text-[#4A2E14] leading-none shadow-sm tabular-nums">
              {draggedItem.kind === 'generator'
                ? `★${draggedItem.level}`
                : draggedItem.kind === 'bonus' && isBoosterChain(draggedItem.chainId)
                  ? draggedItem.level >= 4
                    ? draggedItem.chainId === 'boostEnergy'
                      ? '∞'
                      : draggedItem.chainId === 'boostRecharge'
                        ? '↻'
                        : '▲'
                    : `Ч.${draggedItem.level}`
                  : draggedItem.kind === 'genPart'
                    ? `Ч.${draggedItem.level}`
                    : draggedItem.level}
            </span>
          </div>
        );
      })()}
    </div>
  );
}
