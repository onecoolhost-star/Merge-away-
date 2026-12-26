import { Check, Coins, Gem, Gift, Star } from 'lucide-react';
import { CITIZENS, STAR_CHEST_TARGET, getItemDef } from '../game/catalog';
import { canFulfillOrder, discoveryKey, getBoardItemCounts } from '../game/engine';
import { BoardItem, InfoTarget, Order, ParcelItem } from '../game/types';
import { CitizenAvatar } from './CitizenAvatar';
import { ItemArtwork } from './ItemArtwork';

interface OrdersPanelProps {
  orders: Order[];
  board: (BoardItem | null)[];
  parcels: ParcelItem[];
  highlightReadyOrder?: boolean;
  starChestProgress?: number;
  onOpenTown?: () => void;
  onFulfillOrder: (orderId: string) => void;
  onClaimParcel: () => void;
  onInspectItem: (target: InfoTarget) => void;
  onFindGenerator?: (chainId: BoardItem['chainId']) => void;
}

export function OrdersPanel({
  orders,
  board,
  parcels,
  highlightReadyOrder = false,
  starChestProgress = 0,
  onOpenTown,
  onFulfillOrder,
  onClaimParcel,
  onInspectItem,
  onFindGenerator,
}: OrdersPanelProps) {
  const counts = getBoardItemCounts(board);
  const nextParcel = parcels[0] ?? null;
  const firstReadyIdx = orders.findIndex((o) => canFulfillOrder(o, counts));

  return (
    <section
      aria-label="Замовлення містян"
      className="w-full mx-auto px-0.5 flex flex-col gap-1"
    >
      {/* Playducky-style Parcel Reward Queue */}
      {nextParcel && (
        <button
          type="button"
          onClick={onClaimParcel}
          className="gloss-cap w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#FFF6D6] via-[#FFE19C] to-[#FFF6D6] border-2 border-[#E0A324] shadow-[0_2px_0_#B37D10] hover:brightness-[1.02] active:translate-y-[1px] transition-all cursor-pointer"
          title="Натисніть, щоб забрати подарунок на дошку"
        >
          <div className="relative z-10 flex items-center gap-1.5 min-w-0">
            <span className="w-6 h-6 rounded-lg bg-gradient-to-b from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center shrink-0 shadow-xs animate-gift-wiggle">
              <Gift className="w-3.5 h-3.5" />
            </span>
            <div className="text-left min-w-0 flex items-center gap-1.5">
              <span className="font-display font-bold text-[11px] text-[#593A12] truncate">
                {nextParcel.label}
                {parcels.length > 1 ? ` (+${parcels.length - 1})` : ''}
              </span>
            </div>
          </div>
          <span className="relative z-10 px-2.5 py-0.5 rounded-lg bg-gradient-to-b from-[#34D982] to-[#179654] text-white text-[10px] font-display font-bold whitespace-nowrap shrink-0 shadow-[0_1.5px_0_#0F6B3B]">
            Забрати
          </span>
        </button>
      )}

      {/* Compact Playducky Star Chest milestone ribbon right above the awning */}
      {onOpenTown && (() => {
        const chestReady = starChestProgress >= STAR_CHEST_TARGET;
        const chestPct = Math.min(100, Math.round((starChestProgress / STAR_CHEST_TARGET) * 100));
        return (
          <button
            type="button"
            onClick={onOpenTown}
            className={`group flex items-center gap-1.5 px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
              chestReady
                ? 'bg-gradient-to-r from-[#FFF6D6] via-[#FFE28A] to-[#FFF6D6] border-[#DF9F20] shadow-[0_1.5px_0_#A87212] animate-order-pulse'
                : 'bg-[#3F2715]/48 hover:bg-[#3F2715]/62 border-[#FFF3D9]/35'
            }`}
            title="Зіркова скриня: виконуйте замовлення та збирайте зірки!"
          >
            <Star
              className={`w-3 h-3 shrink-0 ${
                chestReady
                  ? 'text-[#B86E08] fill-[#FBC225] animate-gift-wiggle'
                  : 'text-[#FFE066] fill-[#F5B727]'
              }`}
            />
            <div className="flex-1 h-1.5 rounded-full bg-black/28 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  chestReady
                    ? 'bg-gradient-to-r from-[#34D982] to-[#16A360]'
                    : 'bg-gradient-to-r from-[#FFE066] to-[#F59E0B]'
                }`}
                style={{ width: `${chestPct}%` }}
              />
            </div>
            <span
              className={`text-[8.5px] font-display font-extrabold tabular-nums leading-none shrink-0 ${
                chestReady ? 'text-[#5C3604]' : 'text-[#FFF7E2]'
              }`}
            >
              {chestReady ? 'Скриня!' : `${Math.min(starChestProgress, STAR_CHEST_TARGET)}/${STAR_CHEST_TARGET}`}
            </span>
          </button>
        );
      })()}

      <div
        className="relative grid grid-cols-4 gap-1.5 px-[5px] pt-[12px] pb-[7px] rounded-[20px] border-2 border-[#FFF5DF]/88 shadow-[inset_0_2px_4px_rgba(92,42,18,0.22),0_3px_0_rgba(128,62,32,0.34),0_6px_14px_rgba(47,30,18,0.18)]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,250,236,0.58) 0px, rgba(255,250,236,0.58) 18px, rgba(226,119,78,0.34) 18px, rgba(226,119,78,0.34) 36px), linear-gradient(180deg, #E89668 0%, #B85D38 100%)',
        }}
      >
        {/* Playducky alternating cream/coral scalloped café awning fringe along bottom edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] inset-x-3 h-[7px] drop-shadow-[0_2px_1px_rgba(62,30,14,0.26)]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 9px 0px, #FFF6E3 0px, #FFF6E3 6px, transparent 6.5px), radial-gradient(circle at 27px 0px, #E38B62 0px, #E38B62 6px, transparent 6.5px)',
            backgroundSize: '36px 7px',
            backgroundRepeat: 'repeat-x',
          }}
        />
        {orders.map((order, orderIdx) => {
          const citizen = CITIZENS[order.citizenId];
          const ready = canFulfillOrder(order, counts);
          const isTutOrder = highlightReadyOrder && ready && orderIdx === firstReadyIdx;
          const satisfiedCount = order.requirements.filter(
            (r) => (counts.get(discoveryKey(r.chainId, r.level)) ?? 0) >= r.count
          ).length;
          const partiallyReady = !ready && satisfiedCount > 0;
          const isHighValue = !ready && order.rewardStars >= 3;
          const isDual = order.requirements.length > 1;
          const firstReq = order.requirements[0];

          const progressRatio =
            order.requirements.length > 0
              ? order.requirements.reduce((sum, r) => {
                  const have = counts.get(discoveryKey(r.chainId, r.level)) ?? 0;
                  return sum + Math.min(1, have / r.count);
                }, 0) / order.requirements.length
              : 0;
          const nextMissingReq = order.requirements.find(
            (r) => (counts.get(discoveryKey(r.chainId, r.level)) ?? 0) < r.count
          );

          return (
            <button
              key={order.id}
              type="button"
              onClick={() => {
                if (ready) {
                  onFulfillOrder(order.id);
                } else if (nextMissingReq && onFindGenerator) {
                  onFindGenerator(nextMissingReq.chainId);
                } else if (firstReq) {
                  onInspectItem({
                    kind: 'item',
                    chainId: firstReq.chainId,
                    level: firstReq.level,
                  });
                }
              }}
              title={`${citizen.name}: ${order.requirements
                .map((r) => `${getItemDef(r.chainId, r.level).name} (рів. ${r.level})${r.count > 1 ? ` ×${r.count}` : ''}`)
                .join(' + ')}`}
              className={`relative overflow-visible rounded-[16px] pt-[18px] pb-1 px-1 flex flex-col items-center justify-between border-2 transition-all duration-150 min-h-[76px] cursor-pointer ${
                isTutOrder
                  ? 'bg-gradient-to-b from-[#FFFDF2] via-[#E5F9EE] to-[#CEF0DD] border-[#F59E0B] ring-3 ring-[#FFE066] shadow-[0_3px_0_#117543,0_0_16px_rgba(245,158,11,0.5)] z-20 animate-order-pulse'
                  : ready
                    ? 'bg-gradient-to-b from-[#F5FFF9] via-[#E5F9EE] to-[#C8EED8] border-[#1BA862] shadow-[0_2.5px_0_#117543,inset_0_1.5px_0_rgba(255,255,255,0.95)] hover:brightness-[1.02] active:translate-y-[1px] animate-order-pulse'
                    : isHighValue
                      ? 'bg-gradient-to-b from-[#FFFDF2] via-[#FFF6D6] to-[#FAE29C] border-[#E0A324] shadow-[0_2.5px_0_#B37D10,inset_0_1.5px_0_rgba(255,255,255,0.95)] hover:brightness-[1.02]'
                      : partiallyReady
                        ? 'bg-gradient-to-b from-[#F9FFFC] to-[#E2F5EB] border-[#52BE87] shadow-[0_2.5px_0_#348D60,inset_0_1.5px_0_rgba(255,255,255,0.95)] hover:border-[#37B575]'
                        : 'bg-gradient-to-b from-[#FFFFFF] via-[#FFFBF2] to-[#F1E2CA] border-[#D4B488] shadow-[0_2.5px_0_#A68459,inset_0_1.5px_0_rgba(255,255,255,0.95)] hover:border-[#BA9766]'
              }`}
            >
              {/* Clipped inner shell for top gloss sheen, awning accent strip & ready shimmer */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[14px] overflow-hidden">
                <span
                  className="absolute top-0 left-0 right-0 h-[3.5px] opacity-90"
                  style={{
                    background: ready
                      ? 'linear-gradient(90deg, #34D982 0%, #169653 100%)'
                      : `linear-gradient(90deg, ${citizen.fallbackColor} 0%, ${citizen.fallbackColor}cc 100%)`,
                  }}
                />
                <span className="absolute top-[3.5px] inset-x-1 h-4 rounded-t-[10px] bg-gradient-to-b from-white/75 to-transparent" />
                {ready && (
                  <span className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-order-shine" />
                )}
              </span>

              {/* Tiny Playducky speech-bubble pointer aiming down at the merge board */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rotate-45 rounded-[1.5px] border-r-2 border-b-2 z-[1] ${
                  isTutOrder
                    ? 'bg-[#CEF0DD] border-[#F59E0B]'
                    : ready
                      ? 'bg-[#C8EED8] border-[#1BA862]'
                      : isHighValue
                        ? 'bg-[#FAE29C] border-[#E0A324]'
                        : partiallyReady
                          ? 'bg-[#E2F5EB] border-[#52BE87]'
                          : 'bg-[#F1E2CA] border-[#D4B488]'
                }`}
              />

              {isTutOrder && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-0.5 z-30 w-4 h-4 rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] text-[#4A2E07] text-[8px] font-extrabold flex items-center justify-center ring-1.5 ring-white animate-tut-bounce shadow-xs"
                >
                  ▼
                </span>
              )}

              {/* Star reward corner badge */}
              <span
                className="gloss-cap absolute top-1 left-0.5 flex items-center gap-0.5 rounded-full bg-gradient-to-b from-[#FFE470] to-[#E59E16] text-[#4A2E07] px-1 py-0.5 text-[7.5px] font-extrabold leading-none shadow-xs ring-1 ring-white tabular-nums z-20"
                title={`Нагорода: ${order.rewardStars} зірок пригоди`}
              >
                <Star className="w-2 h-2 fill-current" />
                {order.rewardStars}
              </span>

              {/* Signature Playducky VIP corner badge on high-value golden orders */}
              {isHighValue && !isTutOrder && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1 right-0.5 z-20 px-1 py-0.5 rounded-full bg-gradient-to-b from-[#FF82BE] to-[#D61E76] text-white text-[6px] font-extrabold leading-none shadow-xs ring-1 ring-white tracking-tight"
                >
                  VIP
                </span>
              )}

              {/* Pop-out citizen avatar floating above the top ticket rim like Merge Away! */}
              <div
                className={`absolute -top-[10px] left-1/2 -translate-x-1/2 z-10 shrink-0 ${
                  ready ? 'animate-avatar-joy' : ''
                }`}
              >
                {ready && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(52,217,130,0.58)_0%,rgba(52,217,130,0)_72%)] animate-ready-halo"
                  />
                )}
                <CitizenAvatar
                  citizenId={order.citizenId}
                  size="sm"
                  className={`relative z-[1] !w-7 !h-7 ring-2 shadow-[0_2px_4px_rgba(47,30,18,0.28)] ${
                    ready ? 'ring-[#1BA862]' : isHighValue ? 'ring-[#E8A21C]' : 'ring-white'
                  }`}
                />
                {ready && (
                  <span className="absolute -top-0.5 -right-1 z-[2] w-3.5 h-3.5 rounded-full bg-gradient-to-b from-[#34D982] to-[#169653] text-white flex items-center justify-center shadow-xs ring-1.5 ring-white">
                    <Check className="w-2 h-2 stroke-[3.5]" />
                  </span>
                )}
              </div>

              {/* Tiny decorative horizontal hairline framing the requested item */}
              <div aria-hidden="true" className="w-[78%] border-t border-dashed border-[#C7AC87]/75 mb-[1px]" />

              {/* Requested item icon(s) */}
              <div className="flex items-center justify-center gap-0.5 min-h-[30px]">
                {order.requirements.map((req, idx) => {
                  const have = counts.get(discoveryKey(req.chainId, req.level)) ?? 0;
                  const satisfied = have >= req.count;
                  const def = getItemDef(req.chainId, req.level);
                  return (
                    <div
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspectItem({
                          kind: 'item',
                          chainId: req.chainId,
                          level: req.level,
                        });
                      }}
                      className={`relative flex items-center justify-center rounded-[10px] border ${
                        isDual ? 'w-7 h-7' : 'w-8 h-8'
                      } ${
                        satisfied
                          ? 'bg-gradient-to-b from-[#E5FCEF] to-[#C2F0D6] border-[#78CFA0]'
                          : 'bg-gradient-to-b from-[#FAF3E6] to-[#EADCC5] border-[#DFCCB0] hover:border-[#BA9766]'
                      }`}
                      title={`${def.name} (рів. ${req.level})${req.count > 1 ? ` ×${req.count}` : ''} — тисніть для ланцюжка`}
                    >
                      <ItemArtwork
                        kind="item"
                        chainId={req.chainId}
                        level={req.level}
                        className="w-[88%] h-[88%] drop-shadow-[0_1px_1px_rgba(47,30,18,0.2)]"
                      />
                      <span className="absolute -bottom-0.5 -left-0.5 px-0.5 rounded-full bg-[#FFFDF8] border border-[#D4B890] text-[7px] font-extrabold text-[#4F3620] leading-tight shadow-xs tabular-nums">
                        {req.level}
                      </span>
                      {req.count > 1 && (
                        <span
                          className={`absolute -top-1 -right-1 px-0.5 rounded-full text-white text-[7px] font-extrabold leading-tight shadow-xs tabular-nums ring-1 ring-white ${
                            satisfied ? 'bg-[#20A362]' : have > 0 ? 'bg-[#D9822B]' : 'bg-[#5C412E]'
                          }`}
                        >
                          {have > 0 ? `${Math.min(have, req.count)}/${req.count}` : `×${req.count}`}
                        </span>
                      )}
                      {satisfied && req.count <= 1 && (
                        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#20A362] text-white flex items-center justify-center text-[7px] font-extrabold ring-1 ring-white">
                          ✓
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Glossy candy-green submit CTA or cozy reward pill strip */}
              {ready ? (
                <span className="gloss-cap w-full py-0.5 rounded-lg bg-gradient-to-b from-[#34D982] to-[#179654] text-white text-[9px] font-display font-extrabold tracking-wide text-center leading-tight shadow-[0_2px_0_#0F6B3B] flex items-center justify-center gap-0.5">
                  <Check className="relative z-10 w-2.5 h-2.5 stroke-[3.5]" />
                  <span className="relative z-10">Здати</span>
                </span>
              ) : (
                <div className="w-full flex flex-col items-center gap-0.5">
                  <div className="flex items-center justify-center gap-1 px-1.5 rounded-full bg-[#5C3D24]/8 text-[9px] font-extrabold text-[#5B412C] tabular-nums leading-none h-[15px]">
                    <span className="flex items-center gap-0.5">
                      <Coins className="w-2.5 h-2.5 text-[#D9822B]" />
                      {order.rewardCoins}
                    </span>
                    {order.rewardGems > 0 && (
                      <span className="flex items-center gap-0.5 text-[#A61C5E]">
                        <Gem className="w-2.5 h-2.5 text-[#DB2777] fill-[#F472B6]/55" />
                        {order.rewardGems}
                      </span>
                    )}
                  </div>
                  {partiallyReady && (
                    <div className="w-full h-1 rounded-full bg-[#CFE5D8] overflow-hidden" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#20A362] to-[#34D399] transition-all duration-300"
                        style={{ width: `${Math.round(progressRatio * 100)}%` }}
                      />
                    </div>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
