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
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="10"
        fill="#E9E2D4"
        fillOpacity="0.52"
      />
      <g stroke="#B8AC97" strokeWidth="1.2" fill="none" opacity="0.9">
        <path d="M0 0 L64 64 M64 0 L0 64 M32 0 V64 M0 32 H64" opacity="0.5" />
        <path d="M18 0 Q20 18 0 20" />
        <path d="M46 0 Q44 18 64 20" />
        <path d="M0 46 Q18 44 20 64" />
        <path d="M64 46 Q46 44 44 64" />
        <circle cx="32" cy="32" r="14" opacity="0.45" />
      </g>
    </svg>
  );
}

export function MergeBoard({
  board,
  selectedIndex,
  neededKeys,
  particles,
  floaters,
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

    // Always allow selecting locked items, but don't drag them
    if (item.locked) {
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
    <div className="relative select-none w-full max-w-[468px] mx-auto">
      {/* Warm caramel-walnut Merge Away tray */}
      <div className="rounded-[20px] bg-gradient-to-b from-[#8A6243] to-[#63432C] p-2 sm:p-2.5 shadow-[0_12px_28px_rgba(47,38,31,0.28),0_4px_0_#4C3321,inset_0_1.5px_0_rgba(255,235,205,0.32)]">
        <div
          ref={gridRef}
          className="relative grid grid-cols-7 grid-rows-9 gap-1 rounded-[13px] bg-[#D9CBB3] p-1.5 touch-none shadow-[inset_0_2px_4px_rgba(61,45,34,0.22)]"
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
              item.kind === 'item' &&
              neededKeys.has(discoveryKey(item.chainId, item.level));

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
                  className={`relative w-full h-full rounded-[10px] sm:rounded-[12px] flex items-center justify-center transition-transform duration-150 overflow-hidden cursor-pointer ${
                    isEven ? 'bg-[#F7F1E6]' : 'bg-[#EFE6D6]'
                  } ${
                    isSelected
                      ? 'ring-2 ring-[#1B8A5A] bg-[#F0FAF4] z-10'
                      : isMergeTarget && isDragOver
                        ? 'ring-3 ring-[#1B8A5A] bg-[#DFF5E9] scale-105 z-10'
                        : isMergeTarget
                          ? 'ring-2 ring-[#1B8A5A]/55'
                          : isDragOver
                            ? 'ring-2 ring-[#C98944] bg-[#FBF2E3]'
                            : 'hover:brightness-[0.98]'
                  } ${
                    item?.anim === 'shake' ? 'animate-cell-shake' : ''
                  }`}
                  style={{
                    boxShadow: isEven
                      ? 'inset 0 1.5px 2px rgba(77,60,42,0.08)'
                      : 'inset 0 1.5px 2px rgba(77,60,42,0.12)',
                  }}
                  aria-label={
                    item
                      ? `${item.chainId} рівень ${item.level}${item.locked ? ' (заблоковано)' : ''}`
                      : 'Порожня клітинка'
                  }
                >
                  {item && !isDragSource && (
                    <div
                      className={`relative w-[86%] h-[86%] flex items-center justify-center ${
                        item.anim === 'spawn'
                          ? 'animate-item-spawn'
                          : item.anim === 'merge'
                            ? 'animate-item-merge'
                            : ''
                      } ${item.locked ? 'opacity-75 grayscale-[0.25]' : ''} ${
                        genEmpty ? 'opacity-65' : ''
                      }`}
                    >
                      <ItemArtwork
                        kind={item.kind}
                        chainId={item.chainId}
                        level={item.level}
                        className="w-full h-full drop-shadow-[0_2px_2px_rgba(47,38,31,0.18)]"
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
                          className={`absolute -bottom-0.5 -right-0.5 flex items-center gap-0.5 rounded-full px-1 py-0.5 text-[9px] sm:text-[10px] font-extrabold leading-none shadow-sm ring-1 ring-white tabular-nums ${
                            genEmpty
                              ? 'bg-[#6E4F3A] text-[#F5EFE4]'
                              : 'bg-[#F5B727] text-[#3D2D22]'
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
                      {item.kind !== 'generator' && !item.locked && (
                        <span
                          className="absolute bottom-0 left-0 text-[9px] sm:text-[10px] font-extrabold leading-none px-1 py-0.5 rounded-md bg-[#FFFDF8]/90 text-[#4F3E30] shadow-[0_1px_1px_rgba(0,0,0,0.12)] tabular-nums"
                        >
                          {item.level}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Dusty / cobwebbed locked overlay */}
                  {item?.locked && (
                    <>
                      <CobwebOverlay />
                      {item.kind === 'generator' && (
                        <span className="absolute bottom-1 right-1 z-20 flex items-center justify-center w-5 h-5 rounded-full bg-[#6E4F3A] text-white shadow-sm">
                          <Lock className="w-3 h-3" />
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
