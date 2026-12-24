import { Check, Coins, Gem } from 'lucide-react';
import { CITIZENS, getItemDef } from '../game/catalog';
import { canFulfillOrder, discoveryKey, getBoardItemCounts } from '../game/engine';
import { BoardItem, InfoTarget, Order } from '../game/types';
import { CitizenAvatar } from './CitizenAvatar';
import { ItemArtwork } from './ItemArtwork';

interface OrdersPanelProps {
  orders: Order[];
  board: (BoardItem | null)[];
  onFulfillOrder: (orderId: string) => void;
  onInspectItem: (target: InfoTarget) => void;
}

export function OrdersPanel({
  orders,
  board,
  onFulfillOrder,
  onInspectItem,
}: OrdersPanelProps) {
  const counts = getBoardItemCounts(board);

  return (
    <section
      aria-label="Замовлення містян"
      className="w-full max-w-[468px] mx-auto px-0.5"
    >
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
        {orders.map((order) => {
          const citizen = CITIZENS[order.citizenId];
          const ready = canFulfillOrder(order, counts);
          const isDual = order.requirements.length > 1;
          const firstReq = order.requirements[0];

          return (
            <button
              key={order.id}
              type="button"
              onClick={() => {
                if (ready) {
                  onFulfillOrder(order.id);
                } else if (firstReq) {
                  onInspectItem({
                    kind: 'item',
                    chainId: firstReq.chainId,
                    level: firstReq.level,
                  });
                }
              }}
              title={`${citizen.name}: ${order.requirements
                .map((r) => `${getItemDef(r.chainId, r.level).name} (рів. ${r.level})`)
                .join(' + ')}`}
              className={`relative rounded-[16px] pt-2 pb-1.5 px-1.5 flex flex-col items-center justify-between border-2 transition-all duration-150 min-h-[108px] cursor-pointer ${
                ready
                  ? 'bg-gradient-to-b from-[#F4FCF7] to-[#E2F6EA] border-[#20A362] shadow-[0_3px_0_#177A49] hover:brightness-[0.98] active:translate-y-[1px] active:shadow-[0_2px_0_#177A49] animate-order-pulse'
                  : 'bg-gradient-to-b from-[#FFFDF9] to-[#F7EFE2] border-[#E0D1B8] shadow-[0_3px_0_#C9B89D] hover:border-[#C7B394]'
              }`}
            >
              {/* Top citizen avatar with tiny name tooltip */}
              <div className="relative shrink-0">
                <CitizenAvatar
                  citizenId={order.citizenId}
                  size="sm"
                  className={ready ? 'ring-[#20A362]' : 'ring-white'}
                />
                {ready && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#20A362] text-white flex items-center justify-center shadow-xs ring-1.5 ring-white">
                    <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                  </span>
                )}
              </div>

              {/* Requested item icon(s) */}
              <div className="flex items-center justify-center gap-0.5 my-1 min-h-[38px]">
                {order.requirements.map((req, idx) => {
                  const have = counts.get(discoveryKey(req.chainId, req.level)) ?? 0;
                  const satisfied = have >= req.count;
                  const def = getItemDef(req.chainId, req.level);
                  return (
                    <div
                      key={idx}
                      className={`relative flex items-center justify-center rounded-lg ${
                        isDual ? 'w-8 h-8' : 'w-10 h-10'
                      } ${satisfied ? 'bg-[#D3F2DF]' : 'bg-[#EFE6D7]/80'}`}
                      title={`${def.name} (рів. ${req.level})`}
                    >
                      <ItemArtwork
                        kind="item"
                        chainId={req.chainId}
                        level={req.level}
                        className="w-[88%] h-[88%]"
                      />
                      <span className="absolute -bottom-0.5 -left-0.5 px-1 rounded bg-[#FFFDF8] text-[8px] font-extrabold text-[#4F3E30] leading-tight shadow-xs tabular-nums">
                        {req.level}
                      </span>
                      {satisfied && (
                        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#20A362] text-white flex items-center justify-center text-[7px] font-extrabold ring-1 ring-white">
                          ✓
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Compact reward or ready submit CTA */}
              {ready ? (
                <span className="w-full py-0.5 rounded-lg bg-[#20A362] text-white text-[10px] font-display font-bold tracking-wide text-center leading-tight shadow-xs">
                  Здати
                </span>
              ) : (
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-extrabold text-[#5B4B3E] tabular-nums leading-none h-[17px]">
                  <span className="flex items-center gap-0.5">
                    <Coins className="w-3 h-3 text-[#D9822B]" />
                    {order.rewardCoins}
                  </span>
                  {order.rewardGems > 0 && (
                    <span className="flex items-center gap-0.5">
                      <Gem className="w-2.5 h-2.5 text-[#2C7BB6]" />
                      {order.rewardGems}
                    </span>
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
