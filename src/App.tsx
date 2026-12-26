import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CITIZENS,
  FREE_DAILY_ENERGY,
  GENERATOR_RECHARGE_GEM_COST,
  GENERATORS,
  INFINITE_ENERGY_DURATION_MS,
  LOGIN_REWARDS,
  MAX_ENERGY,
  MAX_GEN_PART_LEVEL,
  MAX_GENERATOR_LEVEL,
  MAX_STORAGE_CAPACITY,
  ORDER_STREAK_WINDOW_MS,
  PIGGY_TARGET,
  ROLL_TILES,
  SEASON_TIERS,
  STAR_CHEST_TARGET,
  STICKERS,
  WHEEL_EXTRA_SPIN_GEM_COST,
  WHEEL_SLICES,
  formatCooldown,
  getBackdropDef,
  getBoosterShortTitle,
  getGenPartName,
  getGenPartSellValue,
  getGeneratorStats,
  getItemDef,
  getMaxLevel,
  getStorageExpandCost,
  getTodayKey,
  getXpNeededForLevel,
  isBackdropUnlocked,
  isBoosterChain,
  isStickerUnlocked,
  pickRandomBoosterChain,
  rollGeneratorDrop,
} from './game/catalog';
import {
  applyOfflineRegen,
  canFulfillOrder,
  createBonus,
  createBubble,
  createGenPart,
  createGenerator,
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
  getNeededGeneratorChains,
  getNeededItemKeys,
  getUnlockedCategories,
  incrementDailyProgress,
  loadSavedState,
  persistState,
} from './game/engine';
import { setSoundMuted, sound } from './game/sound';
import {
  ActiveModal,
  BackdropId,
  BoardItem,
  BurstParticle,
  ChainId,
  CitizenDef,
  FloatingFeedback,
  GameScreen,
  GeneratorId,
  InfoTarget,
  ItemCategory,
  SaveState,
} from './game/types';
import { CitizenAvatar } from './components/CitizenAvatar';
import { HudBar } from './components/HudBar';
import { InspectorBar } from './components/InspectorBar';
import { MergeBoard } from './components/MergeBoard';
import { GameModals, TitleOverlay } from './components/Modals';
import { OrdersPanel } from './components/OrdersPanel';
import { TutorialBanner } from './components/TutorialBanner';

const PARTICLE_COLORS = ['#F5B727', '#1B8A5A', '#EC4899', '#8B5CF6', '#FFF8E1'];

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
  const [lastDiceValue, setLastDiceValue] = useState<number | null>(null);
  const [lastRollReward, setLastRollReward] = useState<string | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [isWheelSpinning, setIsWheelSpinning] = useState(false);
  const [lastWheelReward, setLastWheelReward] = useState<string | null>(null);
  const [mergeComboDisplay, setMergeComboDisplay] = useState(0);
  const [feverMeter, setFeverMeter] = useState(0);
  const [feverUntil, setFeverUntil] = useState(0);
  const [rewardChips, setRewardChips] = useState<
    { id: string; text: string; bg: string; dx: number; delay: number }[]
  >([]);
  const [confettiId, setConfettiId] = useState<number>(0);
  const [toast, setToast] = useState<{ message: string; citizenId?: CitizenDef['id'] } | null>(
    null
  );
  const [lastSold, setLastSold] = useState<{
    item: BoardItem;
    cellIndex: number;
    coins: number;
    name: string;
  } | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());
  const toastTimerRef = useRef<number | null>(null);
  const undoTimerRef = useRef<number | null>(null);
  const comboTimerRef = useRef<number | null>(null);
  const confettiTimerRef = useRef<number | null>(null);
  const lastActionRef = useRef<number>(Date.now());
  const mergeComboRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });
  const stateRef = useRef<SaveState>(state);
  stateRef.current = state;
  const feverMeterRef = useRef<number>(feverMeter);
  feverMeterRef.current = feverMeter;
  const fulfillOrderRef = useRef<(orderId: string) => void>(() => {});

  const triggerConfetti = useCallback(() => {
    setConfettiId((n) => n + 1);
    if (confettiTimerRef.current) window.clearTimeout(confettiTimerRef.current);
    confettiTimerRef.current = window.setTimeout(() => setConfettiId(0), 1800);
  }, []);

  const spawnRewardChips = useCallback(
    (chips: { text: string; bg: string }[]) => {
      const batch = chips.map((c, i) => ({
        id: createUid('chip'),
        text: c.text,
        bg: c.bg,
        dx: (i - (chips.length - 1) / 2) * 52,
        delay: i * 0.08,
      }));
      const ids = new Set(batch.map((b) => b.id));
      setRewardChips((prev) => [...prev, ...batch]);
      window.setTimeout(() => {
        setRewardChips((prev) => prev.filter((c) => !ids.has(c.id)));
      }, 1250);
    },
    []
  );

  const markActivity = useCallback(() => {
    lastActionRef.current = Date.now();
    setHintPair(null);
  }, []);

  const showToast = useCallback((message: string, citizenId?: CitizenDef['id']) => {
    setToast({ message, citizenId });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), citizenId ? 2800 : 2200);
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
      if (screen === 'PLAYING' && t - lastActionRef.current >= 6500) {
        setFeverMeter((prev) => (prev > 0 ? Math.max(0, prev - 4) : 0));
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
      let maxEnergy = prev.maxEnergy;
      let board = [...prev.board];
      let parcels = [...prev.parcels];
      let discovered = [...prev.discovered];
      let leveledUp = false;
      const unlockedGenIds: GeneratorId[] = [];

      while (xp >= getXpNeededForLevel(level)) {
        xp -= getXpNeededForLevel(level);
        level += 1;
        leveledUp = true;
        maxEnergy = Math.min(130, MAX_ENERGY + Math.floor(level / 5) * 5);
        const energyBonus = Math.min(80, 35 + Math.floor(level / 3) * 5);
        energy = Math.min(maxEnergy + 50, energy + energyBonus);
        coins += Math.round(level * 28 + Math.pow(level, 1.35) * 12);
        gems += level % 5 === 0 ? 6 : level % 3 === 0 ? 4 : 3;

        // Gradually unlock generators & drop starter assembly parts (harder progression!)
        let matchedUnlock = false;
        for (const def of Object.values(GENERATORS)) {
          if (def.unlockLevel !== level) continue;
          matchedUnlock = true;
          let unlockedAny = false;
          let anchorIdx = -1;
          board = board.map((c, idx) => {
            if (
              c &&
              c.locked &&
              (c.kind === 'generator' || c.kind === 'genPart') &&
              c.chainId === def.chainId
            ) {
              unlockedAny = true;
              anchorIdx = idx;
              return { ...c, locked: false, anim: 'merge' };
            }
            return c;
          });

          const hasLiveGen =
            board.some(
              (c) => c && c.kind === 'generator' && c.chainId === def.chainId && !c.locked
            ) ||
            prev.storage.some(
              (c) => c && c.kind === 'generator' && c.chainId === def.chainId
            );

          if (!hasLiveGen) {
            unlockedGenIds.push(def.id);
            const starterKey = discoveryKey(def.chainId, 1);
            if (!discovered.includes(starterKey)) {
              discovered.push(starterKey);
            }
            // Drop 1× Lv 2 + 1× Lv 1 starter parts instead of a free instant Lv 3 pair
            const dropLevels: number[] = [2, 1];
            for (const partLvl of dropLevels) {
              const emptyIdx = findNearestEmptyCell(board, anchorIdx !== -1 ? anchorIdx : 31);
              if (emptyIdx !== -1) {
                board[emptyIdx] = {
                  ...createGenPart(def.chainId, partLvl, false),
                  anim: 'spawn',
                };
              } else {
                parcels = [
                  ...parcels,
                  createParcel(`Деталь ${partLvl}/3: ${def.name}`, {
                    kind: 'genPart',
                    chainId: def.chainId,
                    level: partLvl,
                  }),
                ];
              }
            }
          } else if (unlockedAny) {
            unlockedGenIds.push(def.id);
          }
        }

        // On intermediate levels, reward steady progress with 1× Lv 1 blueprint for the next locked generator
        if (!matchedUnlock) {
          const nextLockedGen = Object.values(GENERATORS)
            .filter((g) => {
              if (g.unlockLevel <= level) return false;
              const live =
                board.some(
                  (c) => c && c.kind === 'generator' && c.chainId === g.chainId && !c.locked
                ) ||
                prev.storage.some(
                  (c) => c && c.kind === 'generator' && c.chainId === g.chainId
                );
              return !live;
            })
            .sort((a, b) => a.unlockLevel - b.unlockLevel)[0];
          if (nextLockedGen) {
            const emptyIdx = findNearestEmptyCell(board, 31);
            if (emptyIdx !== -1) {
              board[emptyIdx] = {
                ...createGenPart(nextLockedGen.chainId, 1, false),
                anim: 'spawn',
              };
            } else {
              parcels = [
                ...parcels,
                createParcel(`Деталь 1/3: ${nextLockedGen.name}`, {
                  kind: 'genPart',
                  chainId: nextLockedGen.chainId,
                  level: 1,
                }),
              ];
            }
          }
        }
      }

      return {
        next: { ...prev, xp, level, coins, gems, energy, maxEnergy, board, parcels, discovered },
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

  const clearAnimLater = useCallback((indices: number[], delay = 480) => {
    window.setTimeout(() => {
      const idxSet = new Set(indices);
      setState((prev) => ({
        ...prev,
        board: prev.board.map((c, i) =>
          idxSet.has(i) && (c?.anim || c?.spawnFromIdx !== undefined)
            ? { ...c, anim: undefined, spawnFromIdx: undefined }
            : c
        ),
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
      setLastSold(null);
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
        const genStats = getGeneratorStats(def, item.level);
        const charges = item.charges ?? genStats.maxCharges;

        if (charges <= 0) {
          sound.error();
          triggerShake(index);
          const remMs = item.rechargeAt ? Math.max(0, item.rechargeAt - Date.now()) : genStats.rechargeMs;
          showToast(`Перезарядження: ${formatCooldown(remMs)}`);
          return;
        }
        const t = Date.now();
        const isInfiniteEnergy = t < (state.infiniteEnergyUntil ?? 0);
        const boost = state.energyBoost === 2 ? 2 : 1;
        const energyCost = isInfiniteEnergy ? 0 : state.energy >= boost ? boost : 1;
        const effectiveBoost = isInfiniteEnergy ? boost : energyCost;
        if (!isInfiniteEnergy && state.energy <= 0) {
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

        const isFever = t < feverUntil;
        const r = Math.random();
        let spawnLevel = 1;
        if (effectiveBoost === 2) {
          const lv3Odds = Math.min(0.55, (isFever ? 0.45 : 0.18) + genStats.lv3Chance);
          spawnLevel = r < lv3Odds ? 3 : 2;
        } else {
          const lv3Odds = isFever ? Math.min(0.28, genStats.lv3Chance + 0.08) : genStats.lv3Chance;
          const lv2Odds = isFever ? Math.min(0.6, genStats.lv2Chance + 0.22) : genStats.lv2Chance;
          spawnLevel = r < lv3Odds ? 3 : r < lv3Odds + lv2Odds ? 2 : 1;
        }
        const drop = rollGeneratorDrop(genId, item.level);
        const dropChainId = drop.chainId;
        const newItem = {
          ...createItem(dropChainId, spawnLevel),
          anim: 'spawn' as const,
          spawnFromIdx: index,
        };
        sound.spawn();
        if (drop.rarity === 'rare') {
          spawnBurst(emptyIdx, 10);
          spawnFloater(emptyIdx, `Рідко! Рів. ${spawnLevel}${isInfiniteEnergy ? ' ∞' : ''}`, '#DB2777');
        } else if (drop.rarity === 'secondary') {
          spawnBurst(emptyIdx, 6);
          spawnFloater(emptyIdx, `Бонус! Рів. ${spawnLevel}${isInfiniteEnergy ? ' ∞' : ''}`, '#2563EB');
        } else {
          spawnFloater(
            emptyIdx,
            isInfiniteEnergy
              ? spawnLevel >= 2
                ? `Рів. ${spawnLevel} ∞`
                : '∞!'
              : energyCost === 2
                ? `Рів. ${spawnLevel} ×2!`
                : spawnLevel >= 2
                  ? `Рів. ${spawnLevel}!`
                  : `+1`,
            isInfiniteEnergy
              ? '#0891B2'
              : energyCost === 2
                ? '#7C3AED'
                : spawnLevel >= 2
                  ? '#D97706'
                  : def.accent
          );
        }

        if (charges === 1) {
          spawnFloater(index, `⏳ ${formatCooldown(genStats.rechargeMs)}`, '#8E5718');
        }

        setState((prev) => {
          const nextBoard = [...prev.board];
          nextBoard[emptyIdx] = newItem;
          const curGen = nextBoard[index];
          if (curGen && curGen.kind === 'generator') {
            const nextCharges = Math.max(0, (curGen.charges ?? genStats.maxCharges) - 1);
            nextBoard[index] = {
              ...curGen,
              charges: nextCharges,
              maxCharges: genStats.maxCharges,
              // Merge Away! rule: cooldown starts ONLY once the full batch runs out
              rechargeAt: nextCharges <= 0 ? t + genStats.rechargeMs : null,
              anim: 'press',
            };
          }
          const wasFull = prev.energy >= prev.maxEnergy;
          return {
            ...prev,
            board: nextBoard,
            energy: energyCost > 0 ? prev.energy - energyCost : prev.energy,
            lastEnergyAt: energyCost > 0 && wasFull ? t : prev.lastEnergyAt,
            totalSpawnsCount: (prev.totalSpawnsCount ?? 0) + 1,
            totalEnergySpent: (prev.totalEnergySpent ?? 0) + energyCost,
            dailyQuests:
              energyCost > 0 ? incrementDailyProgress(prev, 'energySpent', energyCost) : prev.dailyQuests,
            discovered: addDiscovery(prev.discovered, dropChainId, spawnLevel),
            tutorialStep: prev.tutorialStep === 1 ? 2 : prev.tutorialStep,
          };
        });
        clearAnimLater([emptyIdx, index], 440);
        return;
      }

      if (item.kind === 'bonus') {
        if (isBoosterChain(item.chainId)) {
          if (item.level < 4) {
            sound.error();
            triggerShake(index);
            showToast('Злийте 2 однакові частини, щоб зібрати картку!');
            return;
          }
          if (item.chainId === 'boostEnergy') {
            const tNow = Date.now();
            sound.levelUp();
            triggerConfetti();
            spawnBurst(index, 14);
            spawnFloater(index, '∞ Енергія +2:00!', '#0891B2');
            setState((prev) => {
              const nextBoard = [...prev.board];
              nextBoard[index] = null;
              return {
                ...prev,
                board: nextBoard,
                infiniteEnergyUntil: Math.max(tNow, prev.infiniteEnergyUntil ?? 0) + INFINITE_ENERGY_DURATION_MS,
              };
            });
            setSelectedIndex(null);
            showToast('∞ Безкінечна енергія активована (+2:00)!');
            return;
          }
          if (item.chainId === 'boostRecharge') {
            const restoredIndices: number[] = [];
            state.board.forEach((cell, ci) => {
              if (!cell || cell.kind !== 'generator' || cell.locked) return;
              const gid = getGeneratorIdForItem(cell);
              const gDef = gid ? GENERATORS[gid] : null;
              if (!gDef) return;
              const gStats = getGeneratorStats(gDef, cell.level);
              if ((cell.charges ?? gStats.maxCharges) < gStats.maxCharges || cell.rechargeAt) {
                restoredIndices.push(ci);
              }
            });
            if (restoredIndices.length === 0) {
              sound.error();
              triggerShake(index);
              showToast('Усі генератори вже повністю заряджені!');
              return;
            }
            sound.collectEnergy();
            triggerConfetti();
            restoredIndices.forEach((ri) => {
              spawnBurst(ri, 10);
              spawnFloater(ri, '↻ 100%!', '#059669');
            });
            setState((prev) => {
              const nextBoard = [...prev.board];
              nextBoard[index] = null;
              for (const ri of restoredIndices) {
                const c = nextBoard[ri];
                if (!c || c.kind !== 'generator') continue;
                const gid = getGeneratorIdForItem(c);
                const gDef = gid ? GENERATORS[gid] : null;
                if (!gDef) continue;
                const gStats = getGeneratorStats(gDef, c.level);
                nextBoard[ri] = {
                  ...c,
                  charges: gStats.maxCharges,
                  maxCharges: gStats.maxCharges,
                  rechargeAt: null,
                  anim: 'merge',
                };
              }
              return { ...prev, board: nextBoard };
            });
            clearAnimLater(restoredIndices, 380);
            setSelectedIndex(null);
            showToast(`Відновлено генераторів: ${restoredIndices.length}!`);
            return;
          }
          // boostUpgrade Lv 4 is dragged onto a target item/generator
          sound.select();
          showToast('Перетягніть картку на предмет або генератор (+1 рів.)!');
          return;
        }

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
        return;
      }

      if (item.kind === 'item') {
        const counts = getBoardItemCounts(state.board);
        const matchingReadyOrder = state.orders
          .filter(
            (o) =>
              canFulfillOrder(o, counts) &&
              o.requirements.some((r) => r.chainId === item.chainId && r.level === item.level)
          )
          .sort((a, b) => (b.rewardStars ?? 0) - (a.rewardStars ?? 0) || b.rewardCoins - a.rewardCoins)[0];
        if (matchingReadyOrder) {
          fulfillOrderRef.current(matchingReadyOrder.id);
        }
      }
    },
    [state, feverUntil, showToast, spawnBurst, spawnFloater, triggerShake, triggerConfetti, applyXpGain, clearAnimLater, markActivity]
  );

  const handleMoveOrMerge = useCallback(
    (fromIndex: number, toIndex: number) => {
      markActivity();
      if (fromIndex === toIndex) return;
      const source = state.board[fromIndex];
      const target = state.board[toIndex];
      if (!source || source.locked || source.isBubble) return;

      // Move to empty cell with soft settle bounce
      if (!target) {
        sound.select();
        setState((prev) => {
          const nextBoard = [...prev.board];
          nextBoard[toIndex] = { ...source, anim: 'settle', spawnFromIdx: undefined };
          nextBoard[fromIndex] = null;
          return { ...prev, board: nextBoard };
        });
        clearAnimLater([toIndex], 290);
        setSelectedIndex(toIndex);
        return;
      }

      // Dragging Lv 4 Upgrade Card onto an unlocked item, generator, or genPart boosts its level +1!
      if (
        source.kind === 'bonus' &&
        source.chainId === 'boostUpgrade' &&
        source.level >= 4 &&
        !target.locked &&
        !target.isBubble
      ) {
        if (target.kind === 'item' && target.level < getMaxLevel(target.chainId)) {
          const nextLv = target.level + 1;
          const nextDef = getItemDef(target.chainId, nextLv);
          sound.levelUp();
          triggerConfetti();
          spawnBurst(toIndex, 16);
          spawnFloater(toIndex, `▲ Рів. ${nextLv}!`, '#7C3AED');
          setState((prev) => {
            const nextBoard = [...prev.board];
            nextBoard[fromIndex] = null;
            nextBoard[toIndex] = { ...target, level: nextLv, anim: 'merge' };
            return {
              ...prev,
              board: nextBoard,
              discovered: addDiscovery(prev.discovered, target.chainId, nextLv),
            };
          });
          clearAnimLater([toIndex], 380);
          setSelectedIndex(toIndex);
          showToast(`Підвищено до рів. ${nextLv}: «${nextDef.name}»!`);
          return;
        }
        if (target.kind === 'generator' && target.level < MAX_GENERATOR_LEVEL) {
          const genId = getGeneratorIdForItem(target);
          const genDef = genId ? GENERATORS[genId] : null;
          if (genDef) {
            const nextLv = target.level + 1;
            const nextStats = getGeneratorStats(genDef, nextLv);
            sound.levelUp();
            triggerConfetti();
            spawnBurst(toIndex, 18);
            spawnFloater(toIndex, `▲ ★${nextLv}!`, '#7C3AED');
            setState((prev) => {
              const nextBoard = [...prev.board];
              nextBoard[fromIndex] = null;
              nextBoard[toIndex] = {
                ...target,
                level: nextLv,
                charges: nextStats.maxCharges,
                maxCharges: nextStats.maxCharges,
                rechargeAt: null,
                anim: 'merge',
              };
              return { ...prev, board: nextBoard };
            });
            clearAnimLater([toIndex], 380);
            setSelectedIndex(toIndex);
            showToast(`«${genDef.name}» підвищено до рівня ${nextLv}!`);
            return;
          }
        }
        if (target.kind === 'genPart' && target.level < MAX_GEN_PART_LEVEL) {
          const nextLv = target.level + 1;
          sound.levelUp();
          triggerConfetti();
          spawnBurst(toIndex, 14);
          spawnFloater(toIndex, `▲ Ч.${nextLv}/3!`, '#7C3AED');
          setState((prev) => {
            const nextBoard = [...prev.board];
            nextBoard[fromIndex] = null;
            nextBoard[toIndex] = { ...target, level: nextLv, anim: 'merge' };
            return { ...prev, board: nextBoard };
          });
          clearAnimLater([toIndex], 380);
          setSelectedIndex(toIndex);
          showToast(`Деталь підвищено до частини ${nextLv}/3!`);
          return;
        }
      }

      // Dragging Lv 4 Recharge Card onto an unlocked generator recharges ALL recharging generators!
      if (
        source.kind === 'bonus' &&
        source.chainId === 'boostRecharge' &&
        source.level >= 4 &&
        target.kind === 'generator' &&
        !target.locked
      ) {
        const restoredIndices: number[] = [];
        state.board.forEach((cell, ci) => {
          if (!cell || cell.kind !== 'generator' || cell.locked) return;
          const gid = getGeneratorIdForItem(cell);
          const gDef = gid ? GENERATORS[gid] : null;
          if (!gDef) return;
          const gStats = getGeneratorStats(gDef, cell.level);
          if ((cell.charges ?? gStats.maxCharges) < gStats.maxCharges || cell.rechargeAt) {
            restoredIndices.push(ci);
          }
        });
        if (restoredIndices.length === 0) {
          sound.error();
          triggerShake(toIndex);
          showToast('Усі генератори вже повністю заряджені!');
          return;
        }
        sound.collectEnergy();
        triggerConfetti();
        restoredIndices.forEach((ri) => {
          spawnBurst(ri, 10);
          spawnFloater(ri, '↻ 100%!', '#059669');
        });
        setState((prev) => {
          const nextBoard = [...prev.board];
          nextBoard[fromIndex] = null;
          for (const ri of restoredIndices) {
            const c = nextBoard[ri];
            if (!c || c.kind !== 'generator') continue;
            const gid = getGeneratorIdForItem(c);
            const gDef = gid ? GENERATORS[gid] : null;
            if (!gDef) continue;
            const gStats = getGeneratorStats(gDef, c.level);
            nextBoard[ri] = {
              ...c,
              charges: gStats.maxCharges,
              maxCharges: gStats.maxCharges,
              rechargeAt: null,
              anim: 'merge',
            };
          }
          return { ...prev, board: nextBoard };
        });
        clearAnimLater(restoredIndices, 380);
        setSelectedIndex(toIndex);
        showToast(`Відновлено генераторів: ${restoredIndices.length}!`);
        return;
      }

      // Merge two identical unlocked generators to upgrade their level!
      if (
        source.kind === 'generator' &&
        target.kind === 'generator' &&
        !target.locked &&
        source.chainId === target.chainId &&
        source.level === target.level &&
        source.level < MAX_GENERATOR_LEVEL
      ) {
        const genId = getGeneratorIdForItem(source);
        if (genId) {
          const nextGenLevel = source.level + 1;
          const genDef = GENERATORS[genId];
          sound.levelUp();
          triggerConfetti();
          spawnBurst(toIndex, 18);
          spawnFloater(toIndex, `★ Рів. ${nextGenLevel}!`, '#D97706');
          setState((prev) => {
            const nextBoard = [...prev.board];
            nextBoard[fromIndex] = null;
            nextBoard[toIndex] = { ...createGenerator(genId, false, nextGenLevel), anim: 'merge' };
            return {
              ...prev,
              board: nextBoard,
              totalMergesCount: prev.totalMergesCount + 1,
              seasonPoints: (prev.seasonPoints ?? 0) + 8,
              piggyProgress: (prev.piggyProgress ?? 0) + 3,
              dailyQuests: incrementDailyProgress(prev, 'merges', 1),
            };
          });
          clearAnimLater([toIndex], 380);
          setSelectedIndex(toIndex);
          showToast(`«${genDef.name}» покращено до рівня ${nextGenLevel}!`);
          return;
        }
      }

      // Check merge eligibility
      const maxMerge =
        source.kind === 'genPart' ? MAX_GEN_PART_LEVEL : getMaxLevel(source.chainId) - 1;
      const canMerge =
        source.kind !== 'generator' &&
        target.kind !== 'generator' &&
        source.kind === target.kind &&
        source.chainId === target.chainId &&
        source.level === target.level &&
        source.level <= maxMerge;

      if (canMerge) {
        const wasLocked = Boolean(target.locked);

        // Merging two Lv 3 generator parts ASSEMBLES a brand-new active generator!
        if (source.kind === 'genPart' && source.level >= MAX_GEN_PART_LEVEL) {
          const genId = `gen_${source.chainId}` as GeneratorId;
          const genDef = genId in GENERATORS ? GENERATORS[genId] : null;
          if (genDef) {
            sound.levelUp();
            triggerConfetti();
            spawnBurst(toIndex, 16);
            spawnFloater(toIndex, `Зібрано!`, '#1B8A5A');
            setState((prev) => {
              const nextBoard = [...prev.board];
              nextBoard[fromIndex] = null;
              nextBoard[toIndex] = { ...createGenerator(genId, false), anim: 'merge' };
              return {
                ...prev,
                board: nextBoard,
                discovered: addDiscovery(prev.discovered, source.chainId, 1),
                totalMergesCount: prev.totalMergesCount + 1,
                seasonPoints: (prev.seasonPoints ?? 0) + 5,
                piggyProgress: (prev.piggyProgress ?? 0) + 2,
                unlockedWebsCount: (prev.unlockedWebsCount ?? 0) + (wasLocked ? 1 : 0),
                dailyQuests: incrementDailyProgress(prev, 'merges', 1),
                tutorialStep: prev.tutorialStep === 3 ? 4 : prev.tutorialStep,
              };
            });
            clearAnimLater([toIndex], 380);
            setSelectedIndex(toIndex);
            showToast(`Зібрано генератор: «${genDef.name}»!`);
            return;
          }
        }

        const nextLevel = source.level + 1;
        const nowMs = Date.now();
        const isCombo = nowMs - mergeComboRef.current.lastAt <= 4500;
        const nextCombo = isCombo ? Math.min(5, mergeComboRef.current.count + 1) : 1;
        mergeComboRef.current = { count: nextCombo, lastAt: nowMs };
        setMergeComboDisplay(nextCombo);
        if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
        comboTimerRef.current = window.setTimeout(() => setMergeComboDisplay(0), 4600);

        const isBoosterMerge = source.kind === 'bonus' && isBoosterChain(source.chainId);
        if (wasLocked) {
          sound.unlockWeb();
        } else if (isBoosterMerge && nextLevel >= 4) {
          sound.levelUp();
          triggerConfetti();
        } else {
          sound.merge(Math.min(8, nextLevel + (nextCombo > 1 ? 1 : 0)));
        }
        spawnBurst(toIndex, nextLevel >= 4 || nextCombo >= 2 ? 12 : 8);
        spawnFloater(
          toIndex,
          isBoosterMerge
            ? nextLevel >= 4
              ? 'Картка готова! ✦'
              : `Частина ${nextLevel}/3!`
            : source.kind === 'genPart'
              ? nextLevel >= MAX_GEN_PART_LEVEL
                ? `Частина 3/3! ⚡`
                : `Частина ${nextLevel}/3!`
              : wasLocked
                ? `Звільнено! Рів. ${nextLevel}`
                : nextCombo >= 2
                  ? `Комбо ×${nextCombo}! Рів. ${nextLevel}`
                  : `Рів. ${nextLevel}!`,
          isBoosterMerge
            ? source.chainId === 'boostEnergy'
              ? '#0891B2'
              : source.chainId === 'boostRecharge'
                ? '#059669'
                : '#7C3AED'
            : source.kind === 'genPart'
              ? '#2563EB'
              : nextCombo >= 2
                ? '#DB2777'
                : '#1B8A5A'
        );

        let bonusIndex = -1;
        let bonusItem = null as ReturnType<typeof createBonus> | null;
        const isFeverNow = Date.now() < feverUntil;
        if (!isFeverNow) {
          const boostAmt = nextCombo >= 2 ? 20 : 14;
          const nextFeverVal = feverMeterRef.current + boostAmt;
          if (nextFeverVal >= 100) {
            feverMeterRef.current = 0;
            setFeverMeter(0);
            setFeverUntil(Date.now() + 18000);
            sound.levelUp();
            triggerConfetti();
            showToast('⚡ Гарячий Порив (18с)! Шанс кращих предметів і бонусів!');
          } else {
            feverMeterRef.current = nextFeverVal;
            setFeverMeter(nextFeverVal);
          }
        }
        if (source.kind === 'item' && nextLevel >= 2) {
          const tempBoard = [...state.board];
          tempBoard[fromIndex] = null;
          const freeIdx = findNearestEmptyCell(tempBoard, toIndex);
          if (freeIdx !== -1) {
            const boosterChance =
              nextLevel >= 5 ? (isFeverNow ? 0.28 : 0.2) : isFeverNow ? 0.14 : 0.08;
            if (Math.random() < boosterChance) {
              const bc = pickRandomBoosterChain();
              bonusIndex = freeIdx;
              bonusItem = { ...createBonus(bc, 1), anim: 'spawn' };
              spawnFloater(freeIdx, `✦ ${getBoosterShortTitle(bc)}`, '#7C3AED');
            } else if (nextLevel >= 3) {
              const roll = Math.random();
              if (roll < 0.16 && nextLevel <= 6) {
                // Playducky signature floating bonus duplicate bubble!
                bonusIndex = freeIdx;
                bonusItem = createBubble(source.chainId as ItemCategory, nextLevel);
              } else if (roll < (isFeverNow ? 0.62 : 0.42)) {
                bonusIndex = freeIdx;
                const bRoll = Math.random();
                bonusItem =
                  bRoll < 0.45
                    ? createBonus('coin', isFeverNow ? 2 : 1)
                    : bRoll < 0.78
                      ? createBonus('xp', 1)
                      : createBonus('energy', 1);
                bonusItem = { ...bonusItem, anim: 'spawn' };
              }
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
          let discovered =
            source.kind === 'genPart'
              ? prev.discovered
              : addDiscovery(prev.discovered, source.chainId, nextLevel);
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
            seasonPoints: (prev.seasonPoints ?? 0) + (mergeComboRef.current.count >= 2 ? 2 : 1),
            piggyProgress: (prev.piggyProgress ?? 0) + 1,
            unlockedWebsCount: (prev.unlockedWebsCount ?? 0) + (wasLocked ? 1 : 0),
            dailyQuests: incrementDailyProgress(prev, 'merges', 1),
            tutorialStep:
              source.kind === 'item' && prev.tutorialStep === 0
                ? 1
                : source.kind === 'genPart' && prev.tutorialStep === 3
                  ? 4
                  : prev.tutorialStep,
          };
        });
        clearAnimLater(bonusIndex !== -1 ? [toIndex, bonusIndex] : [toIndex], 480);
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

      // Otherwise swap positions cleanly with soft settle bounce
      sound.swap();
      setState((prev) => {
        const nextBoard = [...prev.board];
        nextBoard[toIndex] = { ...source, anim: 'settle', spawnFromIdx: undefined };
        nextBoard[fromIndex] = { ...target, anim: 'settle', spawnFromIdx: undefined };
        return { ...prev, board: nextBoard };
      });
      clearAnimLater([toIndex, fromIndex], 290);
      setSelectedIndex(toIndex);
    },
    [state.board, feverUntil, triggerConfetti, showToast, spawnBurst, spawnFloater, triggerShake, clearAnimLater, markActivity]
  );

  const handleSellSelected = () => {
    if (selectedIndex === null) return;
    const item = state.board[selectedIndex];
    if (!item || item.locked || item.kind === 'generator') return;
    const isPart = item.kind === 'genPart';
    const def = isPart ? null : getItemDef(item.chainId, item.level);
    const val = isPart ? getGenPartSellValue(item.level) : def!.sellValue;
    const name = isPart ? getGenPartName(item.chainId, item.level) : def!.name;
    const soldIdx = selectedIndex;
    sound.collectCoin();
    spawnFloater(soldIdx, `+${val} мон.`, '#C27419');
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[soldIdx] = null;
      return { ...prev, board: nextBoard, coins: prev.coins + val };
    });
    setLastSold({ item: { ...item, anim: undefined }, cellIndex: soldIdx, coins: val, name });
    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    undoTimerRef.current = window.setTimeout(() => setLastSold(null), 8000);
    setSelectedIndex(null);
  };

  const handleUndoSell = () => {
    if (!lastSold) return;
    const { item, cellIndex, coins: refund, name } = lastSold;
    if (state.coins < refund) {
      sound.error();
      showToast('Не вистачає монет для повернення.');
      return;
    }
    const targetIdx =
      state.board[cellIndex] === null ? cellIndex : findNearestEmptyCell(state.board, cellIndex);
    if (targetIdx === -1) {
      sound.error();
      showToast('Звільніть клітинку на дошці для повернення.');
      return;
    }
    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    sound.select();
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[targetIdx] = { ...item, anim: 'spawn' };
      return { ...prev, board: nextBoard, coins: Math.max(0, prev.coins - refund) };
    });
    clearAnimLater([targetIdx], 260);
    setSelectedIndex(targetIdx);
    setLastSold(null);
    showToast(`Повернено: ${name}`);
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
    const tNow = Date.now();
    const prevStreak = state.orderStreak ?? 0;
    const isStreakActive =
      state.lastOrderCompletedAt > 0 &&
      tNow - state.lastOrderCompletedAt <= ORDER_STREAK_WINDOW_MS;
    const nextStreak = isStreakActive ? Math.min(5, prevStreak + 1) : 1;
    const streakBonusCoins = nextStreak >= 2 ? nextStreak * 6 : 0;
    const citizen = CITIZENS[order.citizenId];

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
        coins: prev.coins + order.rewardCoins + streakBonusCoins,
        gems: prev.gems + order.rewardGems,
        stars: (prev.stars ?? 0) + (order.rewardStars ?? 1),
        starChestProgress: (prev.starChestProgress ?? 0) + (order.rewardStars ?? 1),
        dice: (prev.dice ?? 0) + 1,
        seasonPoints: (prev.seasonPoints ?? 0) + 5 + (nextStreak >= 2 ? 2 : 0),
        piggyProgress: (prev.piggyProgress ?? 0) + 3,
        completedOrdersCount: prev.completedOrdersCount + 1,
        orderStreak: nextStreak,
        lastOrderCompletedAt: tNow,
        dailyQuests: incrementDailyProgress(prev, 'orders', 1),
        tutorialStep: prev.tutorialStep === 2 ? 3 : prev.tutorialStep,
      };

      const xpRes = applyXpGain(withReward, order.rewardXp);
      leveledUp = xpRes.leveledUp;
      unlockedIds = xpRes.unlockedGenIds;

      const unlockedCats: ItemCategory[] = getUnlockedCategories(
        xpRes.next.board,
        xpRes.next.level,
        xpRes.next.storage
      );
      const remainingOrders = xpRes.next.orders.filter((o) => o.id !== orderId);
      const freshOrder = generateOrder(
        unlockedCats,
        xpRes.next.level,
        remainingOrders.map((o) => o.id),
        xpRes.next.completedOrdersCount
      );

      const isVip = (order.rewardStars ?? 1) >= 3;
      let bonusParcels = xpRes.next.parcels;
      if (isVip || Math.random() < 0.3) {
        const bc = pickRandomBoosterChain();
        const bLv = isVip ? 2 : 1;
        bonusParcels = [
          ...bonusParcels,
          createParcel(`Картка: ${getBoosterShortTitle(bc)}`, {
            kind: 'bonus',
            chainId: bc,
            level: bLv,
          }),
        ];
      }

      return {
        ...xpRes.next,
        parcels: bonusParcels,
        orders: [...remainingOrders, freshOrder],
      };
    });

    setSelectedIndex(null);
    markActivity();
    const totalCoinsEarned = order.rewardCoins + streakBonusCoins;
    spawnRewardChips([
      { text: `+${totalCoinsEarned} 🪙`, bg: 'linear-gradient(180deg,#FFE066,#E5A11A)' },
      { text: `+${order.rewardStars ?? 1} ★`, bg: 'linear-gradient(180deg,#FDE047,#D97706)' },
      ...(order.rewardGems > 0
        ? [{ text: `+${order.rewardGems} 💎`, bg: 'linear-gradient(180deg,#F472B6,#DB2777)' }]
        : []),
      { text: `+1 🎲`, bg: 'linear-gradient(180deg,#60A5FA,#2563EB)' },
    ]);
    showToast(
      nextStreak >= 2
        ? `${citizen.name}: Дякую! Серія ×${nextStreak} · +${totalCoinsEarned} мон. · +${order.rewardStars ?? 1} ★`
        : `${citizen.name}: Дякую! +${totalCoinsEarned} мон. · +${order.rewardStars ?? 1} ★ · +1 🎲`,
      order.citizenId
    );
    window.setTimeout(() => {
      if (leveledUp) {
        setNewlyUnlockedGenIds(unlockedIds);
        sound.levelUp();
        triggerConfetti();
        setActiveModal('levelup');
      }
    }, 240);
  };
  fulfillOrderRef.current = handleFulfillOrder;

  const handleCompleteTownTask = (taskId: string) => {
    const task = state.townTasks.find((t) => t.id === taskId);
    if (!task || task.completed || state.stars < task.cost) return;
    sound.starGain();
    let chapterDoneNow = false;
    setState((prev) => {
      const updatedTasks = prev.townTasks.map((t) =>
        t.id === taskId ? { ...t, completed: true } : t
      );
      const chapterTasks = updatedTasks.filter((t) => t.chapter === task.chapter);
      const chapterJustCompleted = chapterTasks.every((t) => t.completed);
      chapterDoneNow = chapterJustCompleted;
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
    if (chapterDoneNow) triggerConfetti();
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
    const stats = getGeneratorStats(def, item.level);
    sound.collectEnergy();
    spawnBurst(selectedIndex, 8);
    spawnFloater(selectedIndex, 'Заряджено!', '#2C7BB6');
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[selectedIndex] = {
        ...item,
        charges: stats.maxCharges,
        maxCharges: stats.maxCharges,
        rechargeAt: null,
        anim: 'merge',
      };
      return { ...prev, gems: prev.gems - GENERATOR_RECHARGE_GEM_COST, board: nextBoard };
    });
    clearAnimLater([selectedIndex], 260);
    markActivity();
  };

  const handleUpgradeGenerator = () => {
    if (selectedIndex === null) return;
    const item = state.board[selectedIndex];
    if (!item || item.kind !== 'generator' || item.locked || item.level >= MAX_GENERATOR_LEVEL) {
      return;
    }
    const genId = getGeneratorIdForItem(item);
    if (!genId) return;
    const def = GENERATORS[genId];
    const curStats = getGeneratorStats(def, item.level);
    if (state.coins < curStats.upgradeCoinCost) {
      sound.error();
      showToast('Не вистачає монет для покращення.');
      return;
    }
    const nextLevel = item.level + 1;
    const nextStats = getGeneratorStats(def, nextLevel);
    sound.levelUp();
    triggerConfetti();
    spawnBurst(selectedIndex, 16);
    spawnFloater(selectedIndex, `★ Рів. ${nextLevel}!`, '#D97706');
    setState((prev) => {
      const nextBoard = [...prev.board];
      nextBoard[selectedIndex] = {
        ...item,
        level: nextLevel,
        charges: nextStats.maxCharges,
        maxCharges: nextStats.maxCharges,
        rechargeAt: null,
        anim: 'merge',
      };
      return {
        ...prev,
        coins: prev.coins - curStats.upgradeCoinCost,
        board: nextBoard,
      };
    });
    clearAnimLater([selectedIndex], 380);
    showToast(`«${def.name}» тепер рівня ${nextLevel}! (⚡${nextStats.maxCharges})`);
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
        discovered:
          parcel.item.kind === 'genPart'
            ? prev.discovered
            : addDiscovery(prev.discovered, parcel.item.chainId, parcel.item.level),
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
        dice: (prev.dice ?? 0) + 1,
        parcels: nextParcels,
        dailyQuests: prev.dailyQuests.map((q) => (q.id === questId ? { ...q, claimed: true } : q)),
      };
    });
    showToast(`Виклик виконано! +${quest.rewardCoins} мон. · +${quest.rewardGems} крист. · +1 🎲`);
  };

  const handleClaimSeasonTier = (tierNum: number) => {
    const def = SEASON_TIERS.find((t) => t.tier === tierNum);
    if (
      !def ||
      state.seasonPoints < def.pointsNeeded ||
      state.claimedSeasonTiers.includes(tierNum)
    ) {
      return;
    }
    sound.giftOpen();
    setState((prev) => {
      const nextParcels = def.bonusItem
        ? [
            ...prev.parcels,
            createParcel(def.bonusItem.label, {
              kind: 'bonus',
              chainId: def.bonusItem.chainId,
              level: def.bonusItem.level,
            }),
          ]
        : prev.parcels;
      return {
        ...prev,
        coins: prev.coins + def.rewardCoins,
        gems: prev.gems + def.rewardGems,
        energy: prev.energy + def.rewardEnergy,
        dice: (prev.dice ?? 0) + def.rewardDice,
        parcels: nextParcels,
        claimedSeasonTiers: [...prev.claimedSeasonTiers, tierNum],
      };
    });
    showToast(`Рівень сезону ${tierNum}! +${def.rewardGems} крист. · +${def.rewardDice} 🎲`);
  };

  const handleClaimPiggy = () => {
    if ((state.piggyProgress ?? 0) < PIGGY_TARGET) return;
    sound.giftOpen();
    setState((prev) => {
      const eligibleGens = Object.values(GENERATORS).filter(
        (g) => g.unlockLevel <= prev.level + 2
      );
      const partPool = eligibleGens.length > 0 ? eligibleGens.map((g) => g.chainId) : ['bakery' as ItemCategory];
      const partCat = partPool[Math.floor(Math.random() * partPool.length)] ?? 'bakery';
      const genName = GENERATORS[`gen_${partCat}` as GeneratorId]?.name ?? 'Генератор';
      const bc = pickRandomBoosterChain();
      return {
        ...prev,
        coins: prev.coins + 60,
        gems: prev.gems + 6,
        energy: prev.energy + 30,
        dice: (prev.dice ?? 0) + 2,
        piggyProgress: 0,
        parcels: [
          ...prev.parcels,
          createParcel(`Деталь: ${genName}`, {
            kind: 'genPart',
            chainId: partCat,
            level: 1,
          }),
          createParcel(`Картка: ${getBoosterShortTitle(bc)}`, {
            kind: 'bonus',
            chainId: bc,
            level: 2,
          }),
        ],
      };
    });
    showToast('Скарбничку розбито! +60 мон. · +6 крист. · +30 ен. · деталь + частина картки!');
    triggerConfetti();
  };

  const handleClaimStarChest = () => {
    if ((state.starChestProgress ?? 0) < STAR_CHEST_TARGET) return;
    sound.giftOpen();
    triggerConfetti();
    setState((prev) => {
      const eligibleGens = Object.values(GENERATORS).filter(
        (g) => g.unlockLevel <= prev.level + 2
      );
      const partPool = eligibleGens.length > 0 ? eligibleGens.map((g) => g.chainId) : ['garden' as ItemCategory];
      const partCat = partPool[Math.floor(Math.random() * partPool.length)] ?? 'garden';
      const genName = GENERATORS[`gen_${partCat}` as GeneratorId]?.name ?? 'Генератор';
      const bc = pickRandomBoosterChain();
      const bLv = Math.random() < 0.35 ? 4 : 2;
      return {
        ...prev,
        coins: prev.coins + 50,
        gems: prev.gems + 5,
        energy: prev.energy + 25,
        dice: (prev.dice ?? 0) + 1,
        starChestProgress: Math.max(0, (prev.starChestProgress ?? 0) - STAR_CHEST_TARGET),
        parcels: [
          ...prev.parcels,
          createParcel(
            bLv === 4
              ? `Картка: ${getBoosterShortTitle(bc)}`
              : `Частина: ${getBoosterShortTitle(bc)}`,
            { kind: 'bonus', chainId: bc, level: bLv }
          ),
          createParcel(`Деталь: ${genName}`, {
            kind: 'genPart',
            chainId: partCat,
            level: 1,
          }),
        ],
      };
    });
    showToast('Зіркову скриню відкрито! +50 мон. · +5 крист. · деталь + картка!');
  };

  const handleTriggerHint = () => {
    const pair = findHintPair(state.board);
    if (pair) {
      sound.select();
      lastActionRef.current = Date.now();
      setHintPair(pair);
      return;
    }
    const neededGen = state.board.find(
      (c) =>
        c &&
        c.kind === 'generator' &&
        !c.locked &&
        neededGeneratorChains.has(c.chainId as ItemCategory)
    );
    if (neededGen) {
      const idx = state.board.indexOf(neededGen);
      if (idx !== -1) {
        handleFocusGenerator(neededGen.chainId);
        showToast('Пари немає — натисніть підсвічений генератор!');
        return;
      }
    }
    sound.error();
    showToast('На дошці поки немає однакових пар.');
  };

  const handleSpinWheel = (paid: boolean) => {
    if (isWheelSpinning) return;
    const todayKey = getTodayKey();
    if (!paid && state.lastWheelSpinDate === todayKey) return;
    if (paid && state.gems < WHEEL_EXTRA_SPIN_GEM_COST) return;

    const sliceIndex = Math.floor(Math.random() * WHEEL_SLICES.length);
    const slice = WHEEL_SLICES[sliceIndex];
    const targetMod = (360 - sliceIndex * (360 / WHEEL_SLICES.length)) % 360;
    const nextRotation =
      wheelRotation + 5 * 360 + ((targetMod - (wheelRotation % 360) + 360) % 360);

    setIsWheelSpinning(true);
    setLastWheelReward(null);
    setWheelRotation(nextRotation);
    sound.wheelSpin();

    window.setTimeout(() => {
      setState((prev) => {
        let coins = prev.coins;
        let gems = prev.gems - (paid ? WHEEL_EXTRA_SPIN_GEM_COST : 0);
        let energy = prev.energy;
        let stars = prev.stars;
        let dice = prev.dice ?? 0;
        let parcels = prev.parcels;

        if (slice.kind === 'coins') coins += slice.amount;
        else if (slice.kind === 'gems') gems += slice.amount;
        else if (slice.kind === 'energy') energy += slice.amount;
        else if (slice.kind === 'stars') stars += slice.amount;
        else if (slice.kind === 'dice') dice += slice.amount;
        else {
          const bc = pickRandomBoosterChain();
          const bLv = Math.random() < 0.5 ? 4 : 2;
          parcels = [
            ...parcels,
            createParcel(`Картка: ${getBoosterShortTitle(bc)}`, {
              kind: 'bonus',
              chainId: bc,
              level: bLv,
            }),
          ];
        }

        return {
          ...prev,
          coins,
          gems: Math.max(0, gems),
          energy,
          stars,
          starChestProgress:
            prev.starChestProgress + (slice.kind === 'stars' ? slice.amount : 0),
          dice,
          parcels,
          lastWheelSpinDate: paid ? prev.lastWheelSpinDate : todayKey,
        };
      });
      setLastWheelReward(slice.label);
      setIsWheelSpinning(false);
      sound.giftOpen();
      if (slice.kind === 'gems' || slice.kind === 'parcel' || slice.kind === 'stars') {
        triggerConfetti();
      }
    }, 3250);
  };

  const handleRollDice = () => {
    if (isRolling || state.dice <= 0) return;
    setIsRolling(true);
    setLastRollReward(null);
    sound.diceRoll();

    const roll = Math.floor(Math.random() * 6) + 1;
    let ticks = 0;
    const spinTimer = window.setInterval(() => {
      ticks += 1;
      setLastDiceValue(Math.floor(Math.random() * 6) + 1);
      if (ticks >= 6) {
        window.clearInterval(spinTimer);
        setLastDiceValue(roll);
        setState((prev) => {
          const prevPos = prev.rollPosition ?? 0;
          const rawNext = prevPos + roll;
          const crossedStart = rawNext >= ROLL_TILES.length;
          const nextPos = rawNext % ROLL_TILES.length;
          const tile = ROLL_TILES[nextPos];

          let coins = prev.coins + (crossedStart ? 15 : 0);
          let gems = prev.gems + (crossedStart ? 2 : 0);
          let energy = prev.energy;
          let stars = prev.stars;
          let dice = Math.max(0, prev.dice - 1);
          let parcels = prev.parcels;
          let rewardMsg = '';

          if (tile.kind === 'coins') {
            coins += tile.amount;
            rewardMsg = `+${tile.amount} монет!`;
          } else if (tile.kind === 'gems') {
            gems += tile.amount;
            rewardMsg = `+${tile.amount} рож. крист.!`;
          } else if (tile.kind === 'energy') {
            energy += tile.amount;
            rewardMsg = `+${tile.amount} енергії!`;
          } else if (tile.kind === 'stars') {
            stars += tile.amount;
            rewardMsg = `+${tile.amount} зірок!`;
          } else if (tile.kind === 'dice') {
            dice += tile.amount;
            rewardMsg = `+${tile.amount} кубик!`;
          } else {
            const bc = pickRandomBoosterChain();
            parcels = [
              ...parcels,
              createParcel(`Картка: ${getBoosterShortTitle(bc)}`, {
                kind: 'bonus',
                chainId: bc,
                level: 2,
              }),
            ];
            rewardMsg = `Частина: ${getBoosterShortTitle(bc)}!`;
          }

          if (crossedStart) {
            rewardMsg = `Коло пройдено (+2 крист.) · ${rewardMsg}`;
          }
          setLastRollReward(rewardMsg);
          return {
            ...prev,
            coins,
            gems,
            energy,
            stars,
            dice,
            parcels,
            rollPosition: nextPos,
            rollLaps: (prev.rollLaps ?? 0) + (crossedStart ? 1 : 0),
          };
        });
        sound.starGain();
        setIsRolling(false);
      }
    }, 65);
  };

  const handleSelectBackdrop = (id: BackdropId) => {
    if (!isBackdropUnlocked(id, state)) return;
    sound.select();
    setState((prev) => ({
      ...prev,
      selectedBackdrop: id,
      unlockedBackdrops: prev.unlockedBackdrops.includes(id)
        ? prev.unlockedBackdrops
        : [...prev.unlockedBackdrops, id],
    }));
    showToast(`Локація: «${getBackdropDef(id).title}»`);
  };

  const handleToggleBoost = () => {
    sound.select();
    setState((prev) => {
      const next: 1 | 2 = prev.energyBoost === 2 ? 1 : 2;
      showToast(
        next === 2
          ? 'Режим ×2: генератор дає предмети вищого рівня!'
          : 'Звичайний режим ×1'
      );
      return { ...prev, energyBoost: next };
    });
  };

  const handleClaimLoginReward = () => {
    const todayKey = getTodayKey();
    if (state.lastLoginClaimDate === todayKey) return;
    const nextDay = (state.loginStreakDay % 7) + 1;
    const reward = LOGIN_REWARDS[nextDay - 1];
    if (!reward) return;
    sound.giftOpen();
    setState((prev) => ({
      ...prev,
      coins: prev.coins + reward.coins,
      gems: prev.gems + reward.gems,
      energy: prev.energy + reward.energy,
      dice: (prev.dice ?? 0) + reward.dice,
      parcels: reward.parcel
        ? [
            ...prev.parcels,
            createParcel(reward.parcel.label, {
              kind: 'bonus',
              chainId: reward.parcel.chainId,
              level: reward.parcel.level,
            }),
          ]
        : prev.parcels,
      loginStreakDay: nextDay,
      lastLoginClaimDate: todayKey,
    }));
    showToast(`Подарунок дня ${nextDay}: ${reward.label}`);
  };

  const handleBuyDiceWithCoins = () => {
    if (state.coins < 45) return;
    sound.collectCoin();
    setState((prev) => ({
      ...prev,
      coins: prev.coins - 45,
      dice: (prev.dice ?? 0) + 2,
    }));
    showToast('+2 кубики для «Кубика удачі»!');
  };

  const handleBuyParcelWithCoins = () => {
    if (state.coins < 60) return;
    sound.giftOpen();
    setState((prev) => ({
      ...prev,
      coins: prev.coins - 60,
      energy: prev.energy + 15,
      parcels: [
        ...prev.parcels,
        createParcel('Скринька сюрпризів', { kind: 'bonus', chainId: 'energy', level: 2 }),
      ],
    }));
    setActiveModal('none');
    showToast('Скринька сюрпризів у черзі над дошкою!');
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
    setLastSold(null);
    setActiveModal('none');
    showToast('Почато нову гру.');
  };

  const handleSkipTutorial = useCallback(() => {
    sound.select();
    setState((prev) => ({ ...prev, tutorialStep: 5 }));
  }, []);

  const handleClaimTutorialReward = useCallback(() => {
    sound.giftOpen();
    triggerConfetti();
    setState((prev) => {
      if (prev.tutorialStep !== 4) return prev;
      return {
        ...prev,
        coins: prev.coins + 25,
        gems: prev.gems + 2,
        energy: prev.energy + 15,
        tutorialStep: 5,
      };
    });
    showToast('Вітаємо! +25 мон. · +2 крист. · +15 ен.');
  }, [triggerConfetti, showToast]);

  const handleReplayTutorial = useCallback(() => {
    sound.select();
    setState((prev) => ({ ...prev, tutorialStep: 0 }));
    showToast('Навчання запущено!');
  }, [showToast]);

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

  const neededGeneratorChains = useMemo(
    () => getNeededGeneratorChains(state.orders, state.board),
    [state.orders, state.board]
  );

  const hasReadyOrder = useMemo(() => {
    const counts = getBoardItemCounts(state.board);
    return state.orders.some((o) => canFulfillOrder(o, counts));
  }, [state.orders, state.board]);

  const findMergeableGenPartPair = useCallback((board: (BoardItem | null)[]): number[] => {
    // Prefer two tools Lv 1 parts (1 unlocked + 1 locked or 2 unlocked)
    const toolsOpen: number[] = [];
    const toolsLocked: number[] = [];
    const byKey = new Map<string, { open: number[]; locked: number[] }>();
    board.forEach((cell, idx) => {
      if (!cell || cell.kind !== 'genPart') return;
      if (cell.chainId === 'tools' && cell.level === 1) {
        if (cell.locked) toolsLocked.push(idx);
        else toolsOpen.push(idx);
      }
      const key = `${cell.chainId}:${cell.level}`;
      const bucket = byKey.get(key) ?? { open: [], locked: [] };
      if (cell.locked) bucket.locked.push(idx);
      else bucket.open.push(idx);
      byKey.set(key, bucket);
    });
    if (toolsOpen.length >= 1 && toolsLocked.length >= 1) return [toolsOpen[0], toolsLocked[0]];
    if (toolsOpen.length >= 2) return [toolsOpen[0], toolsOpen[1]];
    for (const bucket of byKey.values()) {
      if (bucket.open.length >= 1 && bucket.locked.length >= 1) return [bucket.open[0], bucket.locked[0]];
      if (bucket.open.length >= 2) return [bucket.open[0], bucket.open[1]];
    }
    return [];
  }, []);

  const tutorialHighlightIndices = useMemo((): number[] => {
    if (screen !== 'PLAYING' || activeModal !== 'none') return [];
    const step = state.tutorialStep ?? 5;
    if (step === 0) {
      const flourOpen: number[] = [];
      state.board.forEach((cell, idx) => {
        if (cell && cell.kind === 'item' && !cell.locked && !cell.isBubble && cell.chainId === 'bakery' && cell.level === 1) {
          flourOpen.push(idx);
        }
      });
      if (flourOpen.length >= 2) return [flourOpen[0], flourOpen[1]];
      const fallback = findHintPair(state.board);
      return fallback ? [fallback[0], fallback[1]] : [];
    }
    if (step === 1) {
      const bakeryGenIdx = state.board.findIndex(
        (c) => c && c.kind === 'generator' && !c.locked && c.chainId === 'bakery'
      );
      if (bakeryGenIdx !== -1) return [bakeryGenIdx];
      const anyGenIdx = state.board.findIndex((c) => c && c.kind === 'generator' && !c.locked);
      return anyGenIdx !== -1 ? [anyGenIdx] : [];
    }
    if (step === 2) {
      if (hasReadyOrder) return [];
      const bakeryGenIdx = state.board.findIndex(
        (c) => c && c.kind === 'generator' && !c.locked && c.chainId === 'bakery'
      );
      return bakeryGenIdx !== -1 ? [bakeryGenIdx] : [];
    }
    if (step === 3) {
      return findMergeableGenPartPair(state.board);
    }
    return [];
  }, [screen, activeModal, state.tutorialStep, state.board, hasReadyOrder, findMergeableGenPartPair]);

  // If player has no mergeable generator parts left on step 3, don't trap them — jump to reward!
  useEffect(() => {
    if (screen !== 'PLAYING' || state.tutorialStep !== 3) return;
    if (findMergeableGenPartPair(state.board).length === 0) {
      setState((prev) => (prev.tutorialStep === 3 ? { ...prev, tutorialStep: 4 } : prev));
    }
  }, [screen, state.tutorialStep, state.board, findMergeableGenPartPair]);

  const activeOrderStreak =
    state.lastOrderCompletedAt > 0 && now - state.lastOrderCompletedAt <= ORDER_STREAK_WINDOW_MS
      ? state.orderStreak ?? 0
      : 0;
  const feverActive = now < feverUntil;
  const feverRemainingSec = feverActive ? Math.max(1, Math.ceil((feverUntil - now) / 1000)) : 0;

  const selectedItem = selectedIndex !== null ? state.board[selectedIndex] : null;
  const readyOrderKeys = useMemo(() => {
    const counts = getBoardItemCounts(state.board);
    const set = new Set<string>();
    for (const o of state.orders) {
      if (!canFulfillOrder(o, counts)) continue;
      for (const r of o.requirements) {
        set.add(discoveryKey(r.chainId, r.level));
      }
    }
    return set;
  }, [state.orders, state.board]);
  const selectedCanQuickSubmit = Boolean(
    selectedItem &&
      selectedItem.kind === 'item' &&
      !selectedItem.locked &&
      !selectedItem.isBubble &&
      readyOrderKeys.has(discoveryKey(selectedItem.chainId, selectedItem.level))
  );
  const storageCount = state.storage.filter((s, i) => i < state.storageCapacity && s !== null).length;
  const storageHasSpace = storageCount < state.storageCapacity;
  const unclaimedChainCount = state.discovered.filter(
    (k) => !state.claimedDiscoveries.includes(k)
  ).length;
  const unclaimedStickersCount = STICKERS.filter(
    (s) => isStickerUnlocked(s.id, state) && !state.claimedStickers.includes(s.id)
  ).length;
  const unclaimedDiscoveriesCount = unclaimedChainCount + unclaimedStickersCount;

  const canClaimLoginToday = state.lastLoginClaimDate !== getTodayKey();
  const freeWheelReady = state.lastWheelSpinDate !== getTodayKey();
  const piggyReady = (state.piggyProgress ?? 0) >= PIGGY_TARGET;
  const claimableDailyCount =
    state.dailyQuests.filter((q) => q.progress >= q.target && !q.claimed).length +
    SEASON_TIERS.filter(
      (t) => state.seasonPoints >= t.pointsNeeded && !state.claimedSeasonTiers.includes(t.tier)
    ).length +
    (canClaimLoginToday ? 1 : 0) +
    (freeWheelReady ? 1 : 0) +
    (piggyReady ? 1 : 0);

  const nextTownTask = state.townTasks.find((t) => !t.completed) ?? null;
  const starChestReady = (state.starChestProgress ?? 0) >= STAR_CHEST_TARGET;
  const hasAffordableTownTask =
    Boolean(nextTownTask && state.stars >= nextTownTask.cost) || starChestReady;
  const activeBackdrop = getBackdropDef(state.selectedBackdrop);

  return (
    <div
      className="relative min-h-dvh w-full overflow-x-hidden flex flex-col items-center justify-start py-1 sm:py-1.5 px-1.5 sm:px-3 transition-[background-image] duration-500"
      style={{
        backgroundColor: activeBackdrop.bgColor,
        backgroundImage: `${activeBackdrop.overlayGradient}, url("${activeBackdrop.imageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Subtle drifting storybook ambient bokeh sparkles over backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <span className="absolute top-[12%] left-[8%] w-16 h-16 rounded-full bg-[#FFF7D6]/40 blur-md animate-bokeh-drift" />
        <span className="absolute top-[28%] right-[10%] w-20 h-20 rounded-full bg-[#FFE4F2]/35 blur-lg animate-bokeh-drift" style={{ animationDelay: '1.6s', animationDuration: '8.5s' }} />
        <span className="absolute bottom-[20%] left-[14%] w-14 h-14 rounded-full bg-[#E3FAF0]/40 blur-md animate-bokeh-drift" style={{ animationDelay: '3s', animationDuration: '7.5s' }} />
        <span className="absolute bottom-[14%] right-[16%] w-24 h-24 rounded-full bg-[#FFF5C7]/30 blur-xl animate-bokeh-drift" style={{ animationDelay: '2.2s', animationDuration: '9.5s' }} />
        <span className="absolute top-[56%] left-[4%] w-10 h-10 rounded-full bg-white/35 blur-sm animate-bokeh-drift" style={{ animationDelay: '0.8s', animationDuration: '6.5s' }} />
      </div>

      {/* Centered playfield sized so HUD + Orders + 7×9 Board + expanded chain hints fit on one screen */}
      <div
        className="relative z-10 w-full flex flex-col gap-1 sm:gap-1.5"
        style={{
          maxWidth: 'min(428px, max(296px, calc((100dvh - 314px) * 7 / 9 + 46px)))',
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
          energyBoost={state.energyBoost}
          lastEnergyAt={state.lastEnergyAt}
          infiniteEnergyUntil={state.infiniteEnergyUntil ?? 0}
          now={now}
          muted={state.muted}
          onOpenEnergy={() => {
            sound.select();
            setActiveModal('energy');
          }}
          onToggleBoost={handleToggleBoost}
          onOpenTown={() => {
            sound.select();
            setActiveModal('town');
          }}
          onTriggerHint={handleTriggerHint}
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
          highlightReadyOrder={screen === 'PLAYING' && activeModal === 'none' && state.tutorialStep === 2}
          starChestProgress={state.starChestProgress ?? 0}
          onOpenTown={() => {
            sound.select();
            setActiveModal('town');
          }}
          onFulfillOrder={handleFulfillOrder}
          onClaimParcel={handleClaimParcel}
          onInspectItem={handleInspectItem}
          onFindGenerator={handleFocusGenerator}
        />

        {/* Main 7x9 Merge Board */}
        <main className="w-full">
          <MergeBoard
            board={state.board}
            selectedIndex={selectedIndex}
            neededKeys={neededKeys}
            readyOrderKeys={readyOrderKeys}
            neededGeneratorChains={neededGeneratorChains}
            mergeCombo={mergeComboDisplay}
            orderStreak={activeOrderStreak}
            particles={particles}
            floaters={floaters}
            hintPair={hintPair}
            tutorialHighlightIndices={tutorialHighlightIndices}
            feverMeter={feverMeter}
            feverActive={feverActive}
            feverRemainingSec={feverRemainingSec}
            energyBoost={state.energyBoost}
            frameGradient={activeBackdrop.frameGradient}
            frameShadow={activeBackdrop.frameShadow}
            gridBg={activeBackdrop.gridBg}
            now={now}
            onSelectCell={(idx) => {
              markActivity();
              const item = state.board[idx];
              if (item) {
                sound.select();
                if (item.locked && item.kind !== 'generator') {
                  const twinIdx = state.board.findIndex(
                    (other, i) =>
                      i !== idx &&
                      other &&
                      !other.locked &&
                      !other.isBubble &&
                      other.kind === item.kind &&
                      other.chainId === item.chainId &&
                      other.level === item.level
                  );
                  if (twinIdx !== -1) {
                    setHintPair([twinIdx, idx]);
                    showToast('Є пара! Перетягніть підсвічений предмет сюди.');
                  }
                }
              }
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
          playerXp={state.xp}
          energyBoost={state.energyBoost}
          coins={state.coins}
          gems={state.gems}
          storageCount={storageCount}
          storageCapacity={state.storageCapacity}
          storageHasSpace={storageHasSpace}
          unclaimedDiscoveriesCount={unclaimedDiscoveriesCount}
          claimableDailyCount={claimableDailyCount}
          hasAffordableTownTask={hasAffordableTownTask}
          undoSellLabel={lastSold ? lastSold.name : null}
          onUndoSell={handleUndoSell}
          onGenerate={() => {
            if (selectedIndex !== null) handleActivateCell(selectedIndex);
          }}
          onUpgradeGenerator={handleUpgradeGenerator}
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
          canQuickSubmit={selectedCanQuickSubmit}
          onQuickSubmit={() => {
            if (selectedIndex !== null) handleActivateCell(selectedIndex);
          }}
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

      {/* Flying Playducky reward chips bursting up on order complete */}
      {rewardChips.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-[132px] left-1/2 -translate-x-1/2 z-[55] w-0 h-0"
        >
          {rewardChips.map((chip) => (
            <span
              key={chip.id}
              className="absolute left-0 top-0 whitespace-nowrap px-2.5 py-1 rounded-full text-white font-display font-extrabold text-xs shadow-lg ring-2 ring-white tabular-nums animate-reward-chip-fly"
              style={
                {
                  background: chip.bg,
                  animationDelay: `${chip.delay}s`,
                  '--rx': `${chip.dx}px`,
                } as React.CSSProperties
              }
            >
              {chip.text}
            </span>
          ))}
        </div>
      )}

      {/* Full-screen Playducky celebration confetti burst */}
      {confettiId > 0 && (
        <div
          key={confettiId}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        >
          {Array.from({ length: 22 }).map((_, i) => {
            const colors = ['#F5B727', '#EC4899', '#20A362', '#3B82F6', '#8B5CF6', '#FB7185'];
            const left = (i * 4.5 + 3) % 96;
            const dx = ((i % 5) - 2) * 28;
            const rot = (i % 2 === 0 ? 1 : -1) * (420 + (i % 4) * 90);
            const delay = (i % 6) * 0.06;
            return (
              <span
                key={i}
                className="absolute top-0 w-2.5 h-3.5 rounded-sm animate-confetti-fall"
                style={
                  {
                    left: `${left}%`,
                    backgroundColor: colors[i % colors.length],
                    animationDelay: `${delay}s`,
                    '--cx': `${dx}px`,
                    '--cr': `${rot}deg`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      )}

      {/* Non-blocking subtle feedback toast (with citizen avatar for order celebrations!) */}
      {toast && (
        <div
          className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 rounded-2xl shadow-xl pointer-events-none whitespace-nowrap flex items-center gap-2 animate-toast-in ${
            toast.citizenId
              ? 'bg-[#FFFDF8] border-2 border-[#20A362] text-[#2F261F] pl-2 pr-3.5 py-1.5 text-xs sm:text-sm font-bold'
              : 'bg-[#3D2D22] text-[#FFFDF8] px-4 py-2 text-xs sm:text-sm font-bold'
          }`}
        >
          {toast.citizenId && (
            <CitizenAvatar citizenId={toast.citizenId} size="sm" className="!w-7 !h-7 ring-[#20A362]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Interactive Beginner Tutorial Banner */}
      {screen === 'PLAYING' && activeModal === 'none' && (state.tutorialStep ?? 5) < 5 && (
        <TutorialBanner
          step={state.tutorialStep ?? 5}
          onSkip={handleSkipTutorial}
          onClaimReward={handleClaimTutorialReward}
        />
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
        orders={state.orders}
        infoTarget={infoTarget}
        newlyUnlockedGenIds={newlyUnlockedGenIds}
        board={state.board}
        dice={state.dice}
        rollPosition={state.rollPosition}
        rollLaps={state.rollLaps}
        lastDiceValue={lastDiceValue}
        lastRollReward={lastRollReward}
        isRolling={isRolling}
        seasonPoints={state.seasonPoints}
        claimedSeasonTiers={state.claimedSeasonTiers}
        selectedBackdrop={state.selectedBackdrop}
        loginStreakDay={state.loginStreakDay}
        lastLoginClaimDate={state.lastLoginClaimDate}
        piggyProgress={state.piggyProgress ?? 0}
        lastWheelSpinDate={state.lastWheelSpinDate ?? ''}
        wheelRotation={wheelRotation}
        isWheelSpinning={isWheelSpinning}
        lastWheelReward={lastWheelReward}
        starChestProgress={state.starChestProgress ?? 0}
        onClose={() => {
          setActiveModal('none');
          if (activeModal === 'levelup') setNewlyUnlockedGenIds([]);
        }}
        onRetrieveFromStorage={handleRetrieveFromStorage}
        onExpandStorage={handleExpandStorage}
        onClaimDiscovery={handleClaimDiscovery}
        onClaimSticker={handleClaimSticker}
        onClaimDailyQuest={handleClaimDailyQuest}
        onClaimSeasonTier={handleClaimSeasonTier}
        onClaimLoginReward={handleClaimLoginReward}
        onClaimPiggy={handleClaimPiggy}
        onClaimStarChest={handleClaimStarChest}
        onSpinWheel={handleSpinWheel}
        onRollDice={handleRollDice}
        onSelectBackdrop={handleSelectBackdrop}
        onClaimFreeEnergy={handleClaimFreeEnergy}
        onBuyEnergy={handleBuyEnergy}
        onBuyDiceWithCoins={handleBuyDiceWithCoins}
        onBuyParcelWithCoins={handleBuyParcelWithCoins}
        onCompleteTownTask={handleCompleteTownTask}
        onChangeInfoTarget={setInfoTarget}
        onFocusGenerator={handleFocusGenerator}
        onReplayTutorial={handleReplayTutorial}
        onConfirmReset={handleConfirmReset}
      />
    </div>
  );
}
