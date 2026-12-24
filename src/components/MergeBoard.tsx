import { PointerEvent as ReactPointerEvent, useRef, useState } from 'react';
import { Lock, Zap } from 'lucide-react';
import { BOARD_COLS, BOARD_ROWS, GENERATORS, getMaxLevel } from '../game/catalog';
import { discoveryKey, getGeneratorIdForItem } from '../game/engine';
import { BoardItem, BurstParticle, FloatingFeedback } from '../game/types';
import { ItemArtwork } from './ItemArtwork';

interface MergeBoardProps {
  board: (BoardItem | null)[];
  selectedIndex: number | null;
  neededKeys: Set<string>;
  particles: BurstParticle[];
  floaters: FloatingFeedback[];
  hintPair: [number, number] | null;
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
      {/* Cool deep stone shroud for unmistakable locked vs open contrast */}
      <rect
        x="0.5"
        y="0.5"
        width="63"
        height="63"
        rx="10"
        fill="#4A443E"
        fillOpacity="0.46"
      />
      {/* Frosted corner cobweb strands + subtle diagonal cross */}
      <g stroke="#F4EFE6" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.88">
        <path d="M0 0 L24 24 M64 0 L40 24 M0 64 L24 40 M64 64 L40 40" strokeOpacity="0.72" />
        <path d="M16 0 Q15 15 0 16" />
        <path d="M26 0 Q22 22 0 26" strokeOpacity="0.6" />
        <path d="M48 0 Q49 15 64 16" />
        <path d="M38 0 Q42 22 64 26" strokeOpacity="0.6" />
        <path d="M0 48 Q15 49 16 64" />
        <path d="M64 48 Q49 49 48 64" />
      </g>
      {/* Dark recessed perimeter rim */}
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="10"
        fill="none"
        stroke="#3B342E"
        strokeWidth="2"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

function BubbleOverlay() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ma-bubble-grad" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#9BE2FA" stopOpacity="0.22" />
          <stop offset="85%" stopColor="#E6B2FF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#4BB8E8" stopOpacity="0.58" />
        </radialGradient>
      </defs>
      <circle
        cx="32"
        cy="32"
        r="27"
        fill="url(#ma-bubble-grad)"
        stroke="#FFFFFF"
        strokeOpacity="0.88"
        strokeWidth="2"
      />
      <ellipse
        cx="21"
        cy="19"
        rx="7.5"
        ry="4"
        transform="rotate(-32 21 19)"
        fill="#FFFFFF"
        fillOpacity="0.72"
      />
      <circle cx="44" cy="43" r="2.6" fill="#FFFFFF" fillOpacity="0.52" />
    </svg>
  );
}

export function MergeBoard({
  board,
  selectedIndex,
  neededKeys,
  particles,
  floaters,
  hintPair,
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
      const isDouble = lastTapRef.current.idx === idx && t - lastTapRef.current.time < 340;
      const isAlreadySelected = selectedIndex === idx;
      lastTapRef.current = { idx, time: t };

      if (item && item.kind === 'generator' && !item.locked) {
        // Generators activate immediately on tap for snappy Android-style spawning!
        onSelectCell(idx);
        onActivateCell(idx);
      } else if (item && item.kind === 'bonus' && (isDouble || isAlreadySelected)) {
        onActivateCell(idx);
      } else {
        onSelectCell(idx);
      }
    }
    setDrag(null);
  };

  const canMergeWithDragged = (targetIndex: number): boolean => {
    if (!drag || !drag.active || drag.fromIndex === targetIndex) return false;
    const source = board[drag.fromIndex];
    const target = board[targetIndex];
    if (!source || !target) return false;
    if (source.isBubble || target.isBubble) return false;
    if (source.kind === 'generator' || target.kind === 'generator') return false;
    return (
      source.kind === target.kind &&
      source.chainId === target.chainId &&
      source.level === target.level &&
      source.level < getMaxLevel(source.chainId)
    );
  };

  const draggedItem = drag?.active ? board[drag.fromIndex] : null;

  return (
    <div className="relative select-none w-full mx-auto">
      {/* Warm caramel-walnut Merge Away tray */}
      <div className="rounded-[18px] bg-gradient-to-b from-[#8A6243] to-[#63432C] p-1.5 sm:p-2 shadow-[0_10px_24px_rgba(47,38,31,0.26),0_3px_0_#4C3321,inset_0_1.5px_0_rgba(255,235,205,0.32)]">
        <div
          ref={gridRef}
          className="relative grid grid-cols-7 grid-rows-9 gap-[3px] rounded-[12px] bg-[#6E563F] p-1 sm:p-1.5 touch-none shadow-[inset_0_3px_6px_rgba(38,26,18,0.45)]"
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

            const isOrderNeeded =
              item &&
              !item.locked &&
              !item.isBubble &&
              item.kind === 'item' &&
              neededKeys.has(discoveryKey(item.chainId, item.level));

            const isHinted =
              Boolean(item) &&
              !drag?.active &&
              hintPair !== null &&
              (hintPair[0] === idx || hintPair[1] === idx);

            const bubbleSec =
              item?.isBubble && item.bubbleExpiresAt
                ? Math.max(0, Math.ceil((item.bubbleExpiresAt - now) / 1000))
                : 0;

            const genId = item ? getGeneratorIdForItem(item) : null;
            const genDef = genId ? GENERATORS[genId] : null;
            const genEmpty =
              item && item.kind === 'generator' && !item.locked && (item.charges ?? 0) <= 0;
            const rechargeSec =
              genEmpty && item?.rechargeAt ? Math.max(1, Math.ceil((item.rechargeAt - now) / 1000)) : 0;

            const cellParticles = particles.filter((p) => p.cellIndex === idx);
            const cellFloaters = floaters.filter((f) => f.cellIndex === idx);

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
                  className={`relative w-full h-full rounded-[10px] sm:rounded-[12px] flex items-center justify-center transition-transform duration-150 cursor-pointer ${
                    item?.kind === 'generator' && !item.locked ? 'overflow-visible z-[4]' : 'overflow-hidden'
                  } ${
                    isMergeTarget && isDragOver
                      ? 'ring-3 ring-[#10B981] bg-[#CCF5DF] scale-105 z-10'
                      : item?.locked
                        ? 'bg-[#8F877D]'
                        : isSelected
                          ? 'ring-2.5 ring-[#16A360] bg-[#EAFBF2] z-10'
                          : isDragOver
                            ? 'ring-2 ring-[#E09B3D] bg-[#FFF4DC]'
                            : isHinted
                              ? 'ring-2.5 ring-[#F5B727] bg-[#FFF6DA]'
                              : item?.isBubble
                                ? 'bg-[#E2F5FD] ring-1 ring-[#78C7E8]'
                                : item?.kind === 'generator'
                                  ? 'bg-gradient-to-b from-[#FFFBF0] to-[#F6DFB0] ring-2 ring-[#D4A04A] border-b-2 border-[#B57B24]'
                                  : isEven
                                    ? 'bg-[#FFFDF7] hover:brightness-[0.98]'
                                    : 'bg-[#F2E5CF] hover:brightness-[0.98]'
                  } ${
                    isMergeTarget && !(isMergeTarget && isDragOver)
                      ? 'ring-2.5 ring-[#10B981]'
                      : ''
                  } ${
                    item?.anim === 'shake' ? 'animate-cell-shake' : ''
                  }`}
                  style={{
                    boxShadow: item?.locked
                      ? 'inset 0 2px 5px rgba(32,26,20,0.45)'
                      : item?.kind === 'generator'
                        ? '0 2px 4px rgba(72,46,20,0.22), inset 0 2px 0 rgba(255,255,255,0.9)'
                        : isEven
                          ? 'inset 0 1.5px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(130,104,76,0.12)'
                          : 'inset 0 1.5px 0 rgba(255,255,255,0.65), inset 0 -1px 0 rgba(130,104,76,0.18)',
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
                      className={`relative flex items-center justify-center ${
                        item.kind === 'generator'
                          ? 'w-[114%] h-[114%] -translate-y-[4%] pointer-events-none'
                          : 'w-[86%] h-[86%]'
                      } ${
                        item.anim === 'spawn'
                          ? 'animate-item-spawn'
                          : item.anim === 'merge'
                            ? 'animate-item-merge'
                            : item.isBubble
                              ? 'animate-bubble-float'
                              : isHinted
                                ? 'animate-hint-breathe'
                                : ''
                      } ${item.locked ? 'opacity-60 grayscale-[0.72] brightness-90' : ''} ${
                        genEmpty ? 'opacity-65' : ''
                      }`}
                    >
                      <ItemArtwork
                        kind={item.kind}
                        chainId={item.chainId}
                        level={item.level}
                        className={`${
                          item.isBubble
                            ? 'w-[76%] h-[76%] drop-shadow-[0_2px_2px_rgba(47,38,31,0.18)]'
                            : item.kind === 'generator'
                              ? 'w-full h-full drop-shadow-[0_4px_5px_rgba(47,32,20,0.34)]'
                              : 'w-full h-full drop-shadow-[0_2px_2px_rgba(47,38,31,0.18)]'
                        }`}
                      />

                      {/* Order-ready checkmark highlight */}
                      {isOrderNeeded && (
                        <span
                          className="absolute -top-0.5 -right-0.5 w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-[#1B8A5A] text-white flex items-center justify-center text-[10px] font-extrabold shadow-sm ring-1.5 ring-white"
                          title="Потрібно для замовлення"
                        >
                          ✓
                        </span>
                      )}

                      {/* Generator lightning charge badge */}
                      {item.kind === 'generator' && !item.locked && (
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 z-20 flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] sm:text-[10px] font-extrabold leading-none shadow-md ring-2 ring-white tabular-nums ${
                            genEmpty
                              ? 'bg-[#5E4738] text-[#F5EFE4]'
                              : 'bg-[#FFCA28] text-[#3B260F]'
                          }`}
                        >
                          {genEmpty ? (
                            `${rechargeSec}с`
                          ) : (
                            <>
                              <Zap className="w-2.5 h-2.5 fill-current" />
                              {item.charges ?? genDef?.maxCharges}
                            </>
                          )}
                        </span>
                      )}

                      {/* Subtle tier number for items & bonuses */}
                      {item.kind !== 'generator' && !item.locked && !item.isBubble && (
                        <span
                          className="absolute bottom-0 left-0 text-[9px] sm:text-[10px] font-extrabold leading-none px-1 py-0.5 rounded-md bg-[#FFFDF8]/90 text-[#4F3E30] shadow-[0_1px_1px_rgba(0,0,0,0.12)] tabular-nums"
                        >
                          {item.level}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Bonus bubble overlay + countdown badge */}
                  {item?.isBubble && (
                    <>
                      <BubbleOverlay />
                      <span className="absolute bottom-0.5 right-0.5 z-20 px-1 py-0.5 rounded-full bg-[#2489B8] text-white text-[8px] font-extrabold leading-none shadow-sm ring-1 ring-white tabular-nums">
                        {bubbleSec}с
                      </span>
                    </>
                  )}

                  {/* Dusty / cobwebbed locked overlay */}
                  {item?.locked && (
                    <>
                      <CobwebOverlay />
                      {item.kind === 'generator' && (
                        <span
                          className="absolute bottom-0.5 right-0.5 z-20 flex items-center gap-0.5 rounded-full bg-[#5C412E] text-[#FFF8E6] px-1.5 py-0.5 text-[8px] sm:text-[9px] font-extrabold leading-none shadow-md ring-1.5 ring-[#E9D7BC] tabular-nums"
                          title={`Відкриється на рівні ${genDef?.unlockLevel ?? '?'}`}
                        >
                          <Lock className="w-2.5 h-2.5 shrink-0" />
                          {genDef?.unlockLevel}
                        </span>
                      )}
                    </>
                  )}
                </button>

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

      {/* Floating drag ghost */}
      {drag?.active && draggedItem && (
        <div
          className="fixed pointer-events-none z-50 w-16 h-16 -translate-x-1/2 -translate-y-1/2 scale-110 drop-shadow-[0_10px_14px_rgba(47,38,31,0.3)]"
          style={{ left: drag.curX, top: drag.curY }}
        >
          <ItemArtwork
            kind={draggedItem.kind}
            chainId={draggedItem.chainId}
            level={draggedItem.level}
          />
        </div>
      )}
    </div>
  );
}
