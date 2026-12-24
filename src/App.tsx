import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GENERATORS,
  MAX_STORAGE_CAPACITY,
  getItemDef,
  getMaxLevel,
  getStorageExpandCost,
  getXpNeededForLevel,
} from './game/catalog';
import {
  applyOfflineRegen,
  canFulfillOrder,
  createBonus,
  createInitialState,
  createItem,
  createUid,
  discoveryKey,
  findNearestEmptyCell,
  generateOrder,
  getBoardItemCounts,
  getGeneratorIdForItem,
  getNeededItemKeys,
  getUnlockedCategories,
  loadSavedState,
  persistState,
} from './game/engine';
import { setSoundMuted, sound } from './game/sound';
import {
  ActiveModal,
  BurstParticle,
  ChainId,
  FloatingFeedback,
  GameScreen,
  InfoTarget,
  ItemCategory,
  SaveState,
} from './game/types';
import { HudBar } from './components/HudBar';
import { InspectorBar } from './components/InspectorBar';
import { MergeBoard } from './components/MergeBoard';
import { GameModals, TitleOverlay } from './components/Modals';
import { OrdersPanel } from './components/OrdersPanel';

import backdropImage from './assets/images/workshop_backdrop_1798126563296.jpg';

const BACKDROP_URL = backdropImage;

const PARTICLE_COLORS = ['#F5B727', '#1B8A5A', '#F07B9A', '#398AD1', '#FFF8E1'];

export default function App() {
  const [hasExistingSave, setHasExistingSave] = useState<boolean>(() => Boolean(loadSavedState()));
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [state, setState] = useState<SaveState>(() => loadSavedState() ?? createInitialState());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [infoTarget, setInfoTarget] = useState<InfoTarget | null>(null);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [floaters, setFloaters] = useState<FloatingFeedback[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  const spawnFloater = useCallback((cellIndex: number, text: string, color: string) => {
    const id = createUid('flt');
    setFloaters((prev) => [...prev, { id, cellIndex, text, color }]);
    window.setTimeout(() => {
      setFloaters((prev) => prev.filter((f) => f.id !== id));
    }, 820);
  }, []);

  const spawnBurst = useCallback((cellIndex: number, count = 8) => {
    const batch: BurstParticle[] = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 22 + Math.random() * 24;
      return {
        id: createUid('pt'),
        cellIndex,
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist),
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        size: 5 + Math.round(Math.random() * 4),
      };
    });
    const ids = new Set(batch.map((p) => p.id));
    setParticles((prev) => [...prev, ...batch]);
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 520);
  }, []);

  // Sync mute flag to Web Audio engine
  useEffect(() => {
    setSoundMuted(state.muted);
  }, [state.muted]);

  // Persist to localStorage
  useEffect(() => {
    if (screen === 'PLAYING') {
      persistState(state);
    }
  }, [state, screen]);

  // 1s ticker for energy recharge & generator cooldowns
  useEffect(() => {
    const interval = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      setState((prev) => applyOfflineRegen(prev, t));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal !== 'none') {
        setActiveModal('none');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal]);

  const applyXpGain = useCallback((prev: SaveState, amount: number): { next: SaveState; leveledUp: boolean } => {
    let xp = prev.xp + amount;
    let level = prev.level;
    let coins = prev.coins;
    let gems = prev.gems;
    let energy = prev.energy;
    let board = prev.board;
    let leveledUp = false;

    while (xp >= getXpNeededForLevel(level)) {
      xp -= getXpNeededForLevel(level);
      level += 1;
      leveledUp = true;
      energy = Math.min(prev.maxEnergy + 30, energy + 35);
      coins += level * 20;
      gems += 3;

      // Unlock Coffee generator at Level 2!
      if (level === 2) {
        board = board.map((c) => {
          if (c && c.kind === 'generator' && c.chainId === 'coffee' && c.locked) {
            return { ...c, locked: false, anim: 'merge' };
          }
          return c;
        });
      }
    }

    return {
      next: { ...prev, xp, level, coins, gems, energy, board },
      leveledUp,
    };
  }, []);

  const addDiscovery = (discovered: string[], chainId: ChainId, level: number): string[] => {
    const k = discoveryKey(chainId, level);
    return discovered.includes(k) ? discovered : [...discovered, k];
  };

  const clearAnimLater = useCallback((indices: number[], delay = 280) => {
    window.setTimeout(() => {
      const idxSet = new Set(indices);
      setState((prev) => ({
        ...prev,
        board: prev.board.map((c, i) => (idxSet.has(i) && c?.anim ? { ...c, anim: undefined } : c)),
      }));
    }, delay);
  }, []);

  const triggerShake = useCallback((cellIndex: number) => {
    setState((prev) => ({
      ...prev,
      board: prev.board.map((c, i) => (i === cellIndex && c ? { ...c, anim: 'shake' } : c)),
    }));
    clearAnimLater([cellIndex], 260);
  }, [clearAnimLater]);

  const handleStart = (fresh: boolean) => {
    sound.select();
    if (fresh) {
      const next = createInitialState();
      setState(next);
      persistState(next);
      setSelectedIndex(null);
      setHasExistingSave(true);
    }
    setScreen('PLAYING');
  };

  const handleActivateCell = useCallback(
    (index: number) => {
      const item = state.board[index];
      if (!item || item.locked) return;

      if (item.kind === 'generator') {
        const genId = getGeneratorIdForItem(item);
        if (!genId) return;
        const def = GENERATORS[genId];
        const charges = item.charges ?? def.maxCharges;

        if (charges <= 0) {
          sound.error();
          triggerShake(index);
          showToast('Генератор відновлюється...');
          return;
        }
        if (state.energy <= 0) {
          sound.error();
          triggerShake(index);
          showToast('Бракує енергії!');
          setActiveModal('energy');
          return;
        }
        const emptyIdx = findNearestEmptyCell(state.board, index);
        if (emptyIdx === -1) {
          sound.error();
          triggerShake(index);
          showToast('Дошка заповнена! Злийте або продайте предмети.');
          return;
        }

        const spawnLevel = Math.random() < 0.14 ? 2 : 1;
        const newItem = { ...createItem(def.chainId, spawnLevel), anim: 'spawn' as const };
        const t = Date.now();
        sound.spawn();
        spawnFloater(emptyIdx, `+1`, def.accent);

        setState((prev) => {
          const nextBoard = [...prev.board];
          nextBoard[emptyIdx] = newItem;
          const curGen = nextBoard[index];
          if (curGen && curGen.kind === 'generator') {
            const nextCharges = Math.max(0, (curGen.charges ?? def.maxCharges) - 1);
            nextBoard[index] = {
              ...curGen,
              charges: nextCharges,
              rechargeAt: curGen.rechargeAt ?? t + def.rechargeMs,
              anim: 'spawn',
            };
          }
          const wasFull = prev.energy >= prev.maxEnergy;
          return {
            ...prev,
            board: nextBoard,
            energy: prev.energy - 1,
            lastEnergyAt: wasFull ? t : prev.lastEnergyAt,
            discovered: addDiscovery(prev.discovered, def.chainId, spawnLevel),
          };
        });
        clearAnimLater([emptyIdx, index], 260);
        return;
      }

      if (item.kind === 'bonus') {
        const def = getItemDef(item.chainId, item.level);
        const val = def.collectValue ?? 1;

        if (item.chainId === 'coin') {
          sound.collectCoin();
          spawnBurst(index, 6);
          spawnFloater(index, `+${val} мон.`, '#C27419');
          setState((prev) => {
            const nextBoard = [...prev.board];
            nextBoard[index] = null;
            return { ...prev, board: nextBoard, coins: prev.coins + val };
          });
        } else if (item.chainId === 'energy') {
          sound.collectEnergy();
          spawnBurst(index, 6);
          spawnFloater(index, `+${val} ен.`, '#C98A00');
          setState((prev) => {
            const nextBoard = [...prev.board];
            nextBoard[index] = null;
            return { ...prev, board: nextBoard, energy: prev.energy + val };
          });
        } else {
          sound.collectCoin();
          spawnBurst(index, 6);
          spawnFloater(index, `+${val} XP`, '#2C7BB6');
          let leveled = false;
          setState((prev) => {
            const nextBoard = [...prev.board];
            nextBoard[index] = null;
            const res = applyXpGain({ ...prev, board: nextBoard }, val);
            leveled = res.leveledUp;
            return res.next;
          });
          window.setTimeout(() => {
            if (leveled) {
              sound.levelUp();
              setActiveModal('levelup');
            }
          }, 180);
        }
        setSelectedIndex(null);
      }
    },
    [state, showToast, spawnBurst, spawnFloater, triggerShake, applyXpGain, clearAnimLater]
  );

  const handleMoveOrMerge = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (fromIndex === toIndex) return;
      const source = state.board[fromIndex];
      const target = state.board[toIndex];
      if (!source || source.locked) return;

      // Move to empty cell
      if (!target) {
        sound.select();
        setState((prev) => {
          const nextBoard = [...prev.board];
          nextBoard[toIndex] = { ...source, anim: undefined };
          nextBoard[fromIndex] = null;
          return { ...prev, board: nextBoard };
        });
        setSelectedIndex(toIndex);
        return;
      }

      // Check merge eligibility
      const canMerge =
        source.kind !== 'generator' &&
        target.kind !== 'generator' &&
        source.kind === target.kind &&
        source.chainId === target.chainId &&
        source.level === target.level &&
        source.level < getMaxLevel(source.chainId);

      if (canMerge) {
        const nextLevel = source.level + 1;
        const wasLocked = Boolean(target.locked);
        if (wasLocked) {
          sound.unlockWeb();
        } else {
          sound.merge(nextLevel);
        }
        spawnBurst(toIndex, nextLevel >= 4 ? 12 : 8);
        spawnFloater(
          toIndex,
          wasLocked ? `Звільнено! Рів. ${nextLevel}` : `Рів. ${nextLevel}!`,
          '#1B8A5A'
        );

        let bonusIndex = -1;
        let bonusItem = null as ReturnType<typeof createBonus> | null;
        if (source.kind === 'item' && nextLevel >= 3 && Math.random() < 0.28) {
          const tempBoard = [...state.board];
          tempBoard[fromIndex] = null;
          bonusIndex = findNearestEmptyCell(tempBoard, toIndex);
          if (bonusIndex !== -1) {
            const roll = Math.random();
            bonusItem =
              roll < 0.45
                ? createBonus('coin', 1)
                : roll < 0.78
                  ? createBonus('xp', 1)
                  : createBonus('energy', 1);
            bonusItem = { ...bonusItem, anim: 'spawn' };
          }
        }

        setState((prev) => {
          const nextBoard = [...prev.board];
          nextBoard[fromIndex] = null;
          nextBoard[toIndex] = {
            id: createUid('mrg'),
            kind: source.kind,
            chainId: source.chainId,
            level: nextLevel,
            locked: false,
            anim: 'merge',
          };
          let discovered = addDiscovery(prev.discovered, source.chainId, nextLevel);
          if (bonusIndex !== -1 && bonusItem) {
            nextBoard[bonusIndex] = bonusItem;
            discovered = addDiscovery(discovered, bonusItem.chainId, bonusItem.level);
          }
          return {
            ...prev,
            board: nextBoard,
            discovered,
            totalMergesCount: prev.totalMergesCount + 1,
          };
        });
        clearAnimLater(bonusIndex !== -1 ? [toIndex, bonusIndex] : [toIndex], 280);
        setSelectedIndex(toIndex);
        return;
      }

      // If target is locked and not matching, gently shake
      if (target.locked) {
        sound.error();
        triggerShake(toIndex);
        showToast('Потрібен такий самий предмет для розблокування!');
        return;
      }

      // Otherwise swap positions cleanly
      sound.swap();
      setState((prev) => {
        const nextBoard = [...prev.board];
        nextBoard[toIndex] = { ...source, anim: undefined };
        nextBoard[fromIndex] = { ...target, anim: undefined };
        return { ...prev, board: nextBoard };
      });
      setSelectedIndex(toIndex);
    },
    [state.board, showToast, spawnBurst, spawnFloater, triggerShake, clearAnimLater]
  );

  const handleSellSelected = () => {
    if (selectedIndex === null) return;
    const item = state.board[selectedIndex];
    if (!item || item.locked || item.kind === 'generator') return;
    const val = getItemDef(item.chainId, item.level).sellValue;
    sound.collectCoin();
    spawnFloater(selectedIndex, `+${val} мон.`, '#C27419');
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[selectedIndex] = null;
      return { ...prev, board: nextBoard, coins: prev.coins + val };
    });
    setSelectedIndex(null);
  };

  const handleStoreSelected = () => {
    if (selectedIndex === null) return;
    const item = state.board[selectedIndex];
    if (!item || item.locked || item.kind === 'generator') return;
    const slotIdx = state.storage.findIndex((s, i) => i < state.storageCapacity && s === null);
    if (slotIdx === -1) {
      showToast('Комора заповнена!');
      return;
    }
    sound.select();
    setState((prev) => {
      const nextBoard = [...prev.board];
      const nextStorage = [...prev.storage];
      nextStorage[slotIdx] = { ...item, anim: undefined };
      nextBoard[selectedIndex] = null;
      return { ...prev, board: nextBoard, storage: nextStorage };
    });
    setSelectedIndex(null);
    showToast('Предмет перенесено в комору.');
  };

  const handleRetrieveFromStorage = (slotIndex: number) => {
    const item = state.storage[slotIndex];
    if (!item) return;
    const emptyIdx = findNearestEmptyCell(state.board, 24);
    if (emptyIdx === -1) {
      sound.error();
      showToast('Звільніть клітинку на дошці!');
      return;
    }
    sound.spawn();
    setState((prev) => {
      const nextBoard = [...prev.board];
      const nextStorage = [...prev.storage];
      nextBoard[emptyIdx] = { ...item, anim: 'spawn' };
      nextStorage[slotIndex] = null;
      return { ...prev, board: nextBoard, storage: nextStorage };
    });
    setSelectedIndex(emptyIdx);
    setActiveModal('none');
  };

  const handleExpandStorage = () => {
    const cost = getStorageExpandCost(state.storageCapacity);
    if (state.storageCapacity >= MAX_STORAGE_CAPACITY || state.coins < cost) return;
    sound.collectCoin();
    setState((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      storageCapacity: prev.storageCapacity + 1,
      storage: [...prev.storage, null],
    }));
    showToast('Додано новий слот у коморі!');
  };

  const handleFulfillOrder = (orderId: string) => {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return;
    const counts = getBoardItemCounts(state.board);
    if (!canFulfillOrder(order, counts)) return;

    sound.orderComplete();
    let leveledUp = false;

    setState((prev) => {
      const nextBoard = [...prev.board];
      const removedIndices: number[] = [];

      for (const req of order.requirements) {
        let remaining = req.count;
        for (let i = 0; i < nextBoard.length && remaining > 0; i += 1) {
          const cell = nextBoard[i];
          if (cell && cell.kind === 'item' && !cell.locked && cell.chainId === req.chainId && cell.level === req.level) {
            nextBoard[i] = null;
            removedIndices.push(i);
            remaining -= 1;
          }
        }
      }

      removedIndices.forEach((idx) => {
        spawnBurst(idx, 10);
      });

      const withReward: SaveState = {
        ...prev,
        board: nextBoard,
        coins: prev.coins + order.rewardCoins,
        gems: prev.gems + order.rewardGems,
        completedOrdersCount: prev.completedOrdersCount + 1,
      };

      const xpRes = applyXpGain(withReward, order.rewardXp);
      leveledUp = xpRes.leveledUp;

      const unlockedCats: ItemCategory[] = getUnlockedCategories(xpRes.next.board, xpRes.next.level);
      const remainingOrders = xpRes.next.orders.filter((o) => o.id !== orderId);
      const freshOrder = generateOrder(
        unlockedCats,
        xpRes.next.level,
        remainingOrders.map((o) => o.id)
      );

      return {
        ...xpRes.next,
        orders: [...remainingOrders, freshOrder],
      };
    });

    setSelectedIndex(null);
    showToast(`Замовлення виконано! +${order.rewardCoins} монет`);
    window.setTimeout(() => {
      if (leveledUp) {
        sound.levelUp();
        setActiveModal('levelup');
      }
    }, 240);
  };

  const handleCompleteTownTask = (taskId: string) => {
    const task = state.townTasks.find((t) => t.id === taskId);
    if (!task || task.completed || state.coins < task.cost) return;
    sound.orderComplete();
    setState((prev) => ({
      ...prev,
      coins: prev.coins - task.cost,
      gems: prev.gems + task.rewardGems,
      energy: prev.energy + task.rewardEnergy,
      townTasks: prev.townTasks.map((t) => (t.id === taskId ? { ...t, completed: true } : t)),
    }));
    showToast(`Відновлено: «${task.title}»!`);
  };

  const handleClaimDiscovery = (chainId: ChainId, level: number) => {
    const key = discoveryKey(chainId, level);
    if (!state.discovered.includes(key) || state.claimedDiscoveries.includes(key)) return;
    sound.collectCoin();
    setState((prev) => ({
      ...prev,
      gems: prev.gems + 1,
      claimedDiscoveries: [...prev.claimedDiscoveries, key],
    }));
    showToast('+1 кристал за нове відкриття!');
  };

  const handleBuyEnergy = (amount: number, gemCost: number) => {
    if (state.gems < gemCost) return;
    sound.collectEnergy();
    setState((prev) => ({
      ...prev,
      gems: prev.gems - gemCost,
      energy: prev.energy + amount,
    }));
    setActiveModal('none');
    showToast(`+${amount} енергії додано!`);
  };

  const handleConfirmReset = () => {
    sound.select();
    const fresh = createInitialState();
    setState(fresh);
    persistState(fresh);
    setSelectedIndex(null);
    setActiveModal('none');
    showToast('Почато нову гру.');
  };

  const handleInspectItem = useCallback((target: InfoTarget) => {
    sound.select();
    setInfoTarget(target);
    setActiveModal('itemInfo');
  }, []);

  const handleFocusGenerator = useCallback(
    (chainId: ChainId) => {
      const idx = state.board.findIndex(
        (c) => c && c.kind === 'generator' && c.chainId === chainId
      );
      if (idx !== -1) {
        sound.select();
        setSelectedIndex(idx);
        setState((prev) => ({
          ...prev,
          board: prev.board.map((c, i) => (i === idx && c ? { ...c, anim: 'merge' } : c)),
        }));
        clearAnimLater([idx], 280);
      } else {
        showToast('Цього генератора зараз немає на дошці.');
      }
    },
    [state.board, clearAnimLater, showToast]
  );

  const neededKeys = useMemo(
    () => getNeededItemKeys(state.orders, state.board),
    [state.orders, state.board]
  );

  const selectedItem = selectedIndex !== null ? state.board[selectedIndex] : null;
  const storageCount = state.storage.filter((s, i) => i < state.storageCapacity && s !== null).length;
  const storageHasSpace = storageCount < state.storageCapacity;
  const unclaimedDiscoveriesCount = state.discovered.filter(
    (k) => !state.claimedDiscoveries.includes(k)
  ).length;

  const nextTownTask = state.townTasks.find((t) => !t.completed) ?? null;
  const hasAffordableTownTask = Boolean(nextTownTask && state.coins >= nextTownTask.cost);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden flex flex-col items-center justify-start py-1.5 sm:py-2.5 px-2 sm:px-4"
      style={{
        backgroundColor: '#DCE6D9',
        backgroundImage: `linear-gradient(180deg, rgba(234,241,232,0.52) 0%, rgba(214,227,211,0.68) 100%), url("${BACKDROP_URL}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Centered authentic mobile-game playfield stack */}
      <div className="w-full max-w-[468px] flex flex-col gap-2">
        <HudBar
          level={state.level}
          xp={state.xp}
          coins={state.coins}
          gems={state.gems}
          energy={state.energy}
          maxEnergy={state.maxEnergy}
          lastEnergyAt={state.lastEnergyAt}
          now={now}
          muted={state.muted}
          onOpenEnergy={() => {
            sound.select();
            setActiveModal('energy');
          }}
          onToggleMute={() => {
            setState((prev) => ({ ...prev, muted: !prev.muted }));
          }}
          onOpenReset={() => {
            sound.select();
            setActiveModal('reset');
          }}
        />

        {/* Compact horizontal Orders strip right above the merge board */}
        <OrdersPanel
          orders={state.orders}
          board={state.board}
          onFulfillOrder={handleFulfillOrder}
          onInspectItem={handleInspectItem}
        />

        {/* Main 7x9 Merge Board */}
        <main className="w-full">
          <MergeBoard
            board={state.board}
            selectedIndex={selectedIndex}
            neededKeys={neededKeys}
            particles={particles}
            floaters={floaters}
            now={now}
            onSelectCell={(idx) => {
              const item = state.board[idx];
              if (item) sound.select();
              setSelectedIndex(item ? idx : null);
            }}
            onActivateCell={handleActivateCell}
            onMoveOrMerge={handleMoveOrMerge}
            onBoardDropOutside={() => {}}
          />
        </main>

        {/* Bottom Item Inspector + Iconic Dock Buttons */}
        <InspectorBar
          selectedItem={selectedItem}
          playerLevel={state.level}
          storageCount={storageCount}
          storageCapacity={state.storageCapacity}
          storageHasSpace={storageHasSpace}
          unclaimedDiscoveriesCount={unclaimedDiscoveriesCount}
          hasAffordableTownTask={hasAffordableTownTask}
          onGenerate={() => {
            if (selectedIndex !== null) handleActivateCell(selectedIndex);
          }}
          onCollect={() => {
            if (selectedIndex !== null) handleActivateCell(selectedIndex);
          }}
          onSell={handleSellSelected}
          onStore={handleStoreSelected}
          onOpenInfo={() => {
            if (selectedItem) {
              handleInspectItem({
                kind: selectedItem.kind,
                chainId: selectedItem.chainId,
                level: selectedItem.level,
              });
            }
          }}
          onFocusGenerator={handleFocusGenerator}
          onOpenStorage={() => {
            sound.select();
            setActiveModal('storage');
          }}
          onOpenCollection={() => {
            sound.select();
            setActiveModal('collection');
          }}
          onOpenTown={() => {
            sound.select();
            setActiveModal('town');
          }}
        />
      </div>

      {/* Non-blocking subtle feedback toast */}
      {toast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-xl bg-[#3D2D22] text-[#FFFDF8] text-xs sm:text-sm font-bold shadow-lg pointer-events-none whitespace-nowrap">
          {toast}
        </div>
      )}

      {/* Title Screen */}
      {screen === 'TITLE_MENU' && (
        <TitleOverlay hasSave={hasExistingSave} onStart={handleStart} />
      )}

      {/* Functional Modals */}
      <GameModals
        activeModal={activeModal}
        storage={state.storage}
        storageCapacity={state.storageCapacity}
        coins={state.coins}
        gems={state.gems}
        level={state.level}
        energy={state.energy}
        maxEnergy={state.maxEnergy}
        discovered={state.discovered}
        claimedDiscoveries={state.claimedDiscoveries}
        townTasks={state.townTasks}
        infoTarget={infoTarget}
        board={state.board}
        onClose={() => setActiveModal('none')}
        onRetrieveFromStorage={handleRetrieveFromStorage}
        onExpandStorage={handleExpandStorage}
        onClaimDiscovery={handleClaimDiscovery}
        onBuyEnergy={handleBuyEnergy}
        onCompleteTownTask={handleCompleteTownTask}
        onChangeInfoTarget={setInfoTarget}
        onFocusGenerator={handleFocusGenerator}
        onConfirmReset={handleConfirmReset}
      />
    </div>
  );
}
