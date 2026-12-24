import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FREE_DAILY_ENERGY,
  GENERATOR_RECHARGE_GEM_COST,
  GENERATORS,
  MAX_STORAGE_CAPACITY,
  STICKERS,
  getItemDef,
  getMaxLevel,
  getStorageExpandCost,
  getXpNeededForLevel,
  isStickerUnlocked,
} from './game/catalog';
import {
  applyOfflineRegen,
  canFulfillOrder,
  createBonus,
  createBubble,
  createInitialState,
  createItem,
  createParcel,
  createUid,
  discoveryKey,
  findHintPair,
  findNearestEmptyCell,
  generateOrder,
  getBoardItemCounts,
  getGeneratorIdForItem,
  getNeededItemKeys,
  getUnlockedCategories,
  incrementDailyProgress,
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
  GeneratorId,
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
  const [newlyUnlockedGenIds, setNewlyUnlockedGenIds] = useState<GeneratorId[]>([]);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [floaters, setFloaters] = useState<FloatingFeedback[]>([]);
  const [hintPair, setHintPair] = useState<[number, number] | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());
  const toastTimerRef = useRef<number | null>(null);
  const lastActionRef = useRef<number>(Date.now());
  const stateRef = useRef<SaveState>(state);
  stateRef.current = state;

  const markActivity = useCallback(() => {
    lastActionRef.current = Date.now();
    setHintPair(null);
  }, []);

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

  // 1s ticker for energy recharge, generator cooldowns, bubble timers & idle merge hint
  useEffect(() => {
    const interval = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      setState((prev) => applyOfflineRegen(prev, t));
      if (screen === 'PLAYING' && activeModal === 'none' && t - lastActionRef.current >= 4500) {
        const pair = findHintPair(stateRef.current.board);
        setHintPair(pair);
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [screen, activeModal]);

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

  const applyXpGain = useCallback(
    (
      prev: SaveState,
      amount: number
    ): { next: SaveState; leveledUp: boolean; unlockedGenIds: GeneratorId[] } => {
      let xp = prev.xp + amount;
      let level = prev.level;
      let coins = prev.coins;
      let gems = prev.gems;
      let energy = prev.energy;
      let board = [...prev.board];
      let parcels = [...prev.parcels];
      let discovered = [...prev.discovered];
      let leveledUp = false;
      const unlockedGenIds: GeneratorId[] = [];

      while (xp >= getXpNeededForLevel(level)) {
        xp -= getXpNeededForLevel(level);
        level += 1;
        leveledUp = true;
        energy = Math.min(prev.maxEnergy + 30, energy + 35);
        coins += level * 20;
        gems += 3;

        // Gradually unlock any generators whose unlockLevel is reached!
        for (const def of Object.values(GENERATORS)) {
          if (def.unlockLevel > level) continue;
          let unlockedNow = false;
          let genBoardIdx = -1;
          board = board.map((c, idx) => {
            if (c && c.kind === 'generator' && c.chainId === def.chainId && c.locked) {
              unlockedNow = true;
              genBoardIdx = idx;
              return { ...c, locked: false, anim: 'merge' };
            }
            return c;
          });

          if (unlockedNow) {
            unlockedGenIds.push(def.id);
            const starterKey = discoveryKey(def.chainId, 1);
            if (!discovered.includes(starterKey)) {
              discovered.push(starterKey);
            }
            // Drop a starter item next to the new generator (or queue it as a parcel if full)
            const emptyIdx = findNearestEmptyCell(board, genBoardIdx !== -1 ? genBoardIdx : 24);
            if (emptyIdx !== -1) {
              board[emptyIdx] = { ...createItem(def.chainId, 1), anim: 'spawn' };
            } else {
              parcels = [
                ...parcels,
                createParcel(`Старт: ${def.name}`, {
                  kind: 'item',
                  chainId: def.chainId,
                  level: 1,
                }),
              ];
            }
          }
        }
      }

      return {
        next: { ...prev, xp, level, coins, gems, energy, board, parcels, discovered },
        leveledUp,
        unlockedGenIds,
      };
    },
    []
  );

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
      markActivity();
      const item = state.board[index];
      if (!item || item.locked || item.isBubble) return;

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
            totalSpawnsCount: (prev.totalSpawnsCount ?? 0) + 1,
            totalEnergySpent: (prev.totalEnergySpent ?? 0) + 1,
            dailyQuests: incrementDailyProgress(prev, 'energySpent', 1),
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
          let unlockedIds: GeneratorId[] = [];
          setState((prev) => {
            const nextBoard = [...prev.board];
            nextBoard[index] = null;
            const res = applyXpGain({ ...prev, board: nextBoard }, val);
            leveled = res.leveledUp;
            unlockedIds = res.unlockedGenIds;
            return res.next;
          });
          window.setTimeout(() => {
            if (leveled) {
              setNewlyUnlockedGenIds(unlockedIds);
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
      markActivity();
      if (fromIndex === toIndex) return;
      const source = state.board[fromIndex];
      const target = state.board[toIndex];
      if (!source || source.locked || source.isBubble) return;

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
        if (source.kind === 'item' && nextLevel >= 3) {
          const tempBoard = [...state.board];
          tempBoard[fromIndex] = null;
          const freeIdx = findNearestEmptyCell(tempBoard, toIndex);
          if (freeIdx !== -1) {
            const roll = Math.random();
            if (roll < 0.16 && nextLevel <= 6) {
              // Playducky signature floating bonus duplicate bubble!
              bonusIndex = freeIdx;
              bonusItem = createBubble(source.chainId as ItemCategory, nextLevel);
            } else if (roll < 0.42) {
              bonusIndex = freeIdx;
              const bRoll = Math.random();
              bonusItem =
                bRoll < 0.45
                  ? createBonus('coin', 1)
                  : bRoll < 0.78
                    ? createBonus('xp', 1)
                    : createBonus('energy', 1);
              bonusItem = { ...bonusItem, anim: 'spawn' };
            }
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
            if (!bonusItem.isBubble) {
              discovered = addDiscovery(discovered, bonusItem.chainId, bonusItem.level);
            }
          }
          return {
            ...prev,
            board: nextBoard,
            discovered,
            totalMergesCount: prev.totalMergesCount + 1,
            unlockedWebsCount: (prev.unlockedWebsCount ?? 0) + (wasLocked ? 1 : 0),
            dailyQuests: incrementDailyProgress(prev, 'merges', 1),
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
    [state.board, showToast, spawnBurst, spawnFloater, triggerShake, clearAnimLater, markActivity]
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
    let unlockedIds: GeneratorId[] = [];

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
        stars: (prev.stars ?? 0) + (order.rewardStars ?? 1),
        completedOrdersCount: prev.completedOrdersCount + 1,
        dailyQuests: incrementDailyProgress(prev, 'orders', 1),
      };

      const xpRes = applyXpGain(withReward, order.rewardXp);
      leveledUp = xpRes.leveledUp;
      unlockedIds = xpRes.unlockedGenIds;

      const unlockedCats: ItemCategory[] = getUnlockedCategories(xpRes.next.board, xpRes.next.level);
      const remainingOrders = xpRes.next.orders.filter((o) => o.id !== orderId);
      const freshOrder = generateOrder(
        unlockedCats,
        xpRes.next.level,
        remainingOrders.map((o) => o.id),
        xpRes.next.completedOrdersCount
      );

      return {
        ...xpRes.next,
        orders: [...remainingOrders, freshOrder],
      };
    });

    setSelectedIndex(null);
    markActivity();
    showToast(`Замовлення виконано! +${order.rewardCoins} мон. · +${order.rewardStars ?? 1} ★`);
    window.setTimeout(() => {
      if (leveledUp) {
        setNewlyUnlockedGenIds(unlockedIds);
        sound.levelUp();
        setActiveModal('levelup');
      }
    }, 240);
  };

  const handleCompleteTownTask = (taskId: string) => {
    const task = state.townTasks.find((t) => t.id === taskId);
    if (!task || task.completed || state.stars < task.cost) return;
    sound.starGain();
    setState((prev) => {
      const updatedTasks = prev.townTasks.map((t) =>
        t.id === taskId ? { ...t, completed: true } : t
      );
      const chapterTasks = updatedTasks.filter((t) => t.chapter === task.chapter);
      const chapterJustCompleted = chapterTasks.every((t) => t.completed);
      const nextParcels = chapterJustCompleted
        ? [
            ...prev.parcels,
            createParcel(`Скриня Глави ${task.chapter}`, {
              kind: 'bonus',
              chainId: 'coin',
              level: Math.min(5, 2 + task.chapter),
            }),
          ]
        : prev.parcels;

      return {
        ...prev,
        stars: prev.stars - task.cost,
        gems: prev.gems + task.rewardGems,
        energy: prev.energy + task.rewardEnergy,
        townTasks: updatedTasks,
        parcels: nextParcels,
      };
    });
    showToast(`Відкрито: «${task.title}»!`);
  };

  const handleUnlockBubble = () => {
    if (selectedIndex === null) return;
    const item = state.board[selectedIndex];
    if (!item || !item.isBubble) return;
    const cost = item.bubbleGemCost ?? 2;
    if (state.gems < cost) return;
    sound.bubblePop();
    spawnBurst(selectedIndex, 10);
    spawnFloater(selectedIndex, 'Відкрито!', '#2C7BB6');
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[selectedIndex] = {
        ...item,
        isBubble: false,
        bubbleExpiresAt: undefined,
        bubbleGemCost: undefined,
        anim: 'merge',
      };
      return {
        ...prev,
        gems: prev.gems - cost,
        board: nextBoard,
        discovered: addDiscovery(prev.discovered, item.chainId, item.level),
      };
    });
    clearAnimLater([selectedIndex], 260);
    markActivity();
  };

  const handlePopBubble = () => {
    if (selectedIndex === null) return;
    const item = state.board[selectedIndex];
    if (!item || !item.isBubble) return;
    sound.bubblePop();
    spawnBurst(selectedIndex, 6);
    const coinLevel = Math.min(3, Math.max(1, Math.floor(item.level / 2)));
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[selectedIndex] = { ...createBonus('coin', coinLevel), anim: 'spawn' };
      return { ...prev, board: nextBoard };
    });
    clearAnimLater([selectedIndex], 260);
    setSelectedIndex(null);
    markActivity();
  };

  const handleRechargeGenerator = () => {
    if (selectedIndex === null) return;
    const item = state.board[selectedIndex];
    if (!item || item.kind !== 'generator' || state.gems < GENERATOR_RECHARGE_GEM_COST) return;
    const genId = getGeneratorIdForItem(item);
    if (!genId) return;
    const def = GENERATORS[genId];
    sound.collectEnergy();
    spawnBurst(selectedIndex, 8);
    spawnFloater(selectedIndex, 'Заряджено!', '#2C7BB6');
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[selectedIndex] = {
        ...item,
        charges: def.maxCharges,
        rechargeAt: null,
        anim: 'merge',
      };
      return { ...prev, gems: prev.gems - GENERATOR_RECHARGE_GEM_COST, board: nextBoard };
    });
    clearAnimLater([selectedIndex], 260);
    markActivity();
  };

  const handleClaimParcel = () => {
    const parcel = state.parcels[0];
    if (!parcel) return;
    const emptyIdx = findNearestEmptyCell(state.board, 24);
    if (emptyIdx === -1) {
      sound.error();
      showToast('Звільніть хоча б 1 клітинку на дошці!');
      return;
    }
    sound.giftOpen();
    spawnBurst(emptyIdx, 12);
    spawnFloater(emptyIdx, parcel.label, '#D9822B');
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[emptyIdx] = {
        ...parcel.item,
        id: createUid('prc'),
        anim: 'spawn',
      };
      return {
        ...prev,
        board: nextBoard,
        parcels: prev.parcels.slice(1),
        discovered: addDiscovery(prev.discovered, parcel.item.chainId, parcel.item.level),
      };
    });
    clearAnimLater([emptyIdx], 280);
    setSelectedIndex(emptyIdx);
    markActivity();
  };

  const handleClaimSticker = (stickerId: string) => {
    const def = STICKERS.find((s) => s.id === stickerId);
    if (!def || state.claimedStickers.includes(stickerId) || !isStickerUnlocked(stickerId, state)) {
      return;
    }
    sound.starGain();
    setState((prev) => ({
      ...prev,
      gems: prev.gems + def.rewardGems,
      claimedStickers: [...prev.claimedStickers, stickerId],
    }));
    showToast(`Наклейка «${def.title}»! +${def.rewardGems} кристалів`);
  };

  const handleClaimDailyQuest = (questId: string) => {
    const quest = state.dailyQuests.find((q) => q.id === questId);
    if (!quest || quest.claimed || quest.progress < quest.target) return;
    sound.giftOpen();
    setState((prev) => {
      const nextParcels = quest.rewardBonusItem
        ? [
            ...prev.parcels,
            createParcel('Щоденний бонус', {
              kind: 'bonus',
              chainId: quest.rewardBonusItem.chainId,
              level: quest.rewardBonusItem.level,
            }),
          ]
        : prev.parcels;
      return {
        ...prev,
        coins: prev.coins + quest.rewardCoins,
        gems: prev.gems + quest.rewardGems,
        energy: prev.energy + quest.rewardEnergy,
        parcels: nextParcels,
        dailyQuests: prev.dailyQuests.map((q) => (q.id === questId ? { ...q, claimed: true } : q)),
      };
    });
    showToast(`Виклик виконано! +${quest.rewardCoins} мон. · +${quest.rewardGems} крист.`);
  };

  const handleClaimFreeEnergy = () => {
    if (state.dailyFreeEnergyClaimed) return;
    sound.collectEnergy();
    setState((prev) => ({
      ...prev,
      energy: prev.energy + FREE_DAILY_ENERGY,
      dailyFreeEnergyClaimed: true,
    }));
    showToast(`+${FREE_DAILY_ENERGY} безкоштовної енергії!`);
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
  const unclaimedChainCount = state.discovered.filter(
    (k) => !state.claimedDiscoveries.includes(k)
  ).length;
  const unclaimedStickersCount = STICKERS.filter(
    (s) => isStickerUnlocked(s.id, state) && !state.claimedStickers.includes(s.id)
  ).length;
  const unclaimedDiscoveriesCount = unclaimedChainCount + unclaimedStickersCount;

  const claimableDailyCount = state.dailyQuests.filter(
    (q) => q.progress >= q.target && !q.claimed
  ).length;

  const nextTownTask = state.townTasks.find((t) => !t.completed) ?? null;
  const hasAffordableTownTask = Boolean(nextTownTask && state.stars >= nextTownTask.cost);

  return (
    <div
      className="relative min-h-dvh w-full overflow-x-hidden flex flex-col items-center justify-start py-1 sm:py-1.5 px-1.5 sm:px-3"
      style={{
        backgroundColor: '#DCE6D9',
        backgroundImage: `linear-gradient(180deg, rgba(234,241,232,0.52) 0%, rgba(214,227,211,0.68) 100%), url("${BACKDROP_URL}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Centered playfield sized so HUD + Orders + 7×9 Board + expanded chain hints fit on one screen */}
      <div
        className="w-full flex flex-col gap-1 sm:gap-1.5"
        style={{
          maxWidth: 'min(428px, max(296px, calc((100dvh - 298px) * 7 / 9 + 46px)))',
        }}
      >
        <HudBar
          level={state.level}
          xp={state.xp}
          coins={state.coins}
          gems={state.gems}
          stars={state.stars}
          energy={state.energy}
          maxEnergy={state.maxEnergy}
          lastEnergyAt={state.lastEnergyAt}
          now={now}
          muted={state.muted}
          onOpenEnergy={() => {
            sound.select();
            setActiveModal('energy');
          }}
          onOpenTown={() => {
            sound.select();
            setActiveModal('town');
          }}
          onToggleMute={() => {
            setState((prev) => ({ ...prev, muted: !prev.muted }));
          }}
          onOpenReset={() => {
            sound.select();
            setActiveModal('reset');
          }}
        />

        {/* Compact horizontal Orders strip + Gift Parcel queue right above the merge board */}
        <OrdersPanel
          orders={state.orders}
          board={state.board}
          parcels={state.parcels}
          onFulfillOrder={handleFulfillOrder}
          onClaimParcel={handleClaimParcel}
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
            hintPair={hintPair}
            now={now}
            onSelectCell={(idx) => {
              markActivity();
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
          gems={state.gems}
          storageCount={storageCount}
          storageCapacity={state.storageCapacity}
          storageHasSpace={storageHasSpace}
          unclaimedDiscoveriesCount={unclaimedDiscoveriesCount}
          claimableDailyCount={claimableDailyCount}
          hasAffordableTownTask={hasAffordableTownTask}
          onGenerate={() => {
            if (selectedIndex !== null) handleActivateCell(selectedIndex);
          }}
          onRechargeGenerator={handleRechargeGenerator}
          onCollect={() => {
            if (selectedIndex !== null) handleActivateCell(selectedIndex);
          }}
          onSell={handleSellSelected}
          onStore={handleStoreSelected}
          onUnlockBubble={handleUnlockBubble}
          onPopBubble={handlePopBubble}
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
          onOpenDaily={() => {
            sound.select();
            setActiveModal('daily');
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
        gameState={state}
        storage={state.storage}
        storageCapacity={state.storageCapacity}
        coins={state.coins}
        gems={state.gems}
        stars={state.stars}
        level={state.level}
        energy={state.energy}
        maxEnergy={state.maxEnergy}
        discovered={state.discovered}
        claimedDiscoveries={state.claimedDiscoveries}
        claimedStickers={state.claimedStickers}
        dailyQuests={state.dailyQuests}
        dailyFreeEnergyClaimed={state.dailyFreeEnergyClaimed}
        townTasks={state.townTasks}
        infoTarget={infoTarget}
        newlyUnlockedGenIds={newlyUnlockedGenIds}
        board={state.board}
        onClose={() => {
          setActiveModal('none');
          if (activeModal === 'levelup') setNewlyUnlockedGenIds([]);
        }}
        onRetrieveFromStorage={handleRetrieveFromStorage}
        onExpandStorage={handleExpandStorage}
        onClaimDiscovery={handleClaimDiscovery}
        onClaimSticker={handleClaimSticker}
        onClaimDailyQuest={handleClaimDailyQuest}
        onClaimFreeEnergy={handleClaimFreeEnergy}
        onBuyEnergy={handleBuyEnergy}
        onCompleteTownTask={handleCompleteTownTask}
        onChangeInfoTarget={setInfoTarget}
        onFocusGenerator={handleFocusGenerator}
        onConfirmReset={handleConfirmReset}
      />
    </div>
  );
}
