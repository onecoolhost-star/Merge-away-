import { BoardEntityKind, ChainId } from '../game/types';

interface ItemArtworkProps {
  kind: BoardEntityKind;
  chainId: ChainId;
  level: number;
  className?: string;
}

const S = '#3A281C'; // Warm rich chocolate outline typical of cozy mobile merge games

function SharedDefs() {
  return (
    <defs>
      {/* Ground shadow under every asset */}
      <radialGradient id="ma-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#3D2A1C" stopOpacity="0.34" />
        <stop offset="70%" stopColor="#3D2A1C" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#3D2A1C" stopOpacity="0" />
      </radialGradient>

      {/* Soft curved candy-gloss top sheen */}
      <linearGradient id="ma-gloss" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
        <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>

      {/* Soft inner specular highlight for medallions */}
      <radialGradient id="ma-item-shine" cx="35%" cy="22%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
        <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>

      {/* Rich 4-stop glossy Playducky candy-enamel material gradients */}
      <linearGradient id="ma-gold" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFF6B3" />
        <stop offset="28%" stopColor="#FFD447" />
        <stop offset="72%" stopColor="#F09C19" />
        <stop offset="100%" stopColor="#C46B0B" />
      </linearGradient>
      <linearGradient id="ma-crust" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFE1A8" />
        <stop offset="30%" stopColor="#F5AE52" />
        <stop offset="75%" stopColor="#D47B24" />
        <stop offset="100%" stopColor="#A65514" />
      </linearGradient>
      <linearGradient id="ma-honey" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="32%" stopColor="#FFCA57" />
        <stop offset="75%" stopColor="#E68A1E" />
        <stop offset="100%" stopColor="#B8620E" />
      </linearGradient>
      <linearGradient id="ma-cream" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#FFF9EC" />
        <stop offset="85%" stopColor="#F2E2C4" />
        <stop offset="100%" stopColor="#D8C29C" />
      </linearGradient>
      <linearGradient id="ma-pink" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFD6E5" />
        <stop offset="30%" stopColor="#FF88B4" />
        <stop offset="72%" stopColor="#E34B84" />
        <stop offset="100%" stopColor="#B02C60" />
      </linearGradient>
      <linearGradient id="ma-red" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFB0B5" />
        <stop offset="28%" stopColor="#F75966" />
        <stop offset="74%" stopColor="#D42F3E" />
        <stop offset="100%" stopColor="#941B29" />
      </linearGradient>
      <linearGradient id="ma-green" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#B8F7C8" />
        <stop offset="28%" stopColor="#5CD682" />
        <stop offset="74%" stopColor="#269E52" />
        <stop offset="100%" stopColor="#166937" />
      </linearGradient>
      <linearGradient id="ma-blue" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#BFE8FF" />
        <stop offset="28%" stopColor="#54AEF2" />
        <stop offset="74%" stopColor="#2474BF" />
        <stop offset="100%" stopColor="#154980" />
      </linearGradient>
      <linearGradient id="ma-ice" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5FEFF" />
        <stop offset="35%" stopColor="#B0EDFA" />
        <stop offset="75%" stopColor="#59C4E3" />
        <stop offset="100%" stopColor="#2B93B5" />
      </linearGradient>
      <linearGradient id="ma-wood" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#E3A971" />
        <stop offset="35%" stopColor="#B87A42" />
        <stop offset="76%" stopColor="#8A5226" />
        <stop offset="100%" stopColor="#5E3314" />
      </linearGradient>
      <linearGradient id="ma-steel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="32%" stopColor="#D6E1EB" />
        <stop offset="70%" stopColor="#99AAB8" />
        <stop offset="100%" stopColor="#5E6E7D" />
      </linearGradient>
      <linearGradient id="ma-slate" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#697987" />
        <stop offset="38%" stopColor="#3F4B57" />
        <stop offset="78%" stopColor="#262E38" />
        <stop offset="100%" stopColor="#161C24" />
      </linearGradient>
      <linearGradient id="ma-coffee" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#C98A61" />
        <stop offset="30%" stopColor="#965632" />
        <stop offset="75%" stopColor="#633219" />
        <stop offset="100%" stopColor="#3B1A0B" />
      </linearGradient>
      <linearGradient id="ma-purple" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#EED1FF" />
        <stop offset="30%" stopColor="#BF7BE8" />
        <stop offset="74%" stopColor="#8B45B8" />
        <stop offset="100%" stopColor="#5C2480" />
      </linearGradient>
      {/* Generator-specific glossy material gradients */}
      <linearGradient id="ma-brass" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF8C7" />
        <stop offset="30%" stopColor="#FFD254" />
        <stop offset="72%" stopColor="#DE961B" />
        <stop offset="100%" stopColor="#9A5908" />
      </linearGradient>
      <linearGradient id="ma-wicker" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FAD593" />
        <stop offset="34%" stopColor="#DE9B49" />
        <stop offset="76%" stopColor="#B56E22" />
        <stop offset="100%" stopColor="#7A4410" />
      </linearGradient>
      <linearGradient id="ma-copper" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5BD95" />
        <stop offset="32%" stopColor="#D17B4B" />
        <stop offset="74%" stopColor="#9C4D26" />
        <stop offset="100%" stopColor="#5E2912" />
      </linearGradient>
      <linearGradient id="ma-screen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EEFCFF" />
        <stop offset="38%" stopColor="#7AD6F5" />
        <stop offset="75%" stopColor="#2C96CF" />
        <stop offset="100%" stopColor="#166094" />
      </linearGradient>
      <linearGradient id="ma-ice-deep" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#B8F0FC" />
        <stop offset="35%" stopColor="#57BFE0" />
        <stop offset="76%" stopColor="#2782AD" />
        <stop offset="100%" stopColor="#145373" />
      </linearGradient>
      <linearGradient id="ma-emerald" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#A8F5C4" />
        <stop offset="30%" stopColor="#3FC275" />
        <stop offset="74%" stopColor="#1B8A4E" />
        <stop offset="100%" stopColor="#0E5430" />
      </linearGradient>
      <radialGradient id="ma-inner-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF7C2" stopOpacity="0.95" />
        <stop offset="65%" stopColor="#FFD257" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ma-glow-bakery" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFE6B3" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-garden" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#B8F7D0" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#22C55E" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-tools" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFD0D4" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#EF4444" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-coffee" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#F5D9BC" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#A66238" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-football" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#B5F5CE" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#16A34A" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-tech" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#C4ECFF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-dolls" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFD1E8" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#EC4899" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-penguins" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#C7F7FF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-art" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#EDD1FF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#9333EA" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-music" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFD1DF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-picnic" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFE1C2" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#F97316" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-camping" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#C0F7ED" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
      </radialGradient>
      <linearGradient id="ma-marine" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#CBE4FF" />
        <stop offset="30%" stopColor="#4F90F7" />
        <stop offset="74%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#163E99" />
      </linearGradient>
      <linearGradient id="ma-lime" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ECFFB8" />
        <stop offset="30%" stopColor="#A3E635" />
        <stop offset="74%" stopColor="#65A30D" />
        <stop offset="100%" stopColor="#3B6107" />
      </linearGradient>
      <linearGradient id="ma-indigo" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#DADFFF" />
        <stop offset="30%" stopColor="#818CF8" />
        <stop offset="74%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#2E268A" />
      </linearGradient>
      <linearGradient id="ma-magenta" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFD4FF" />
        <stop offset="30%" stopColor="#E879F9" />
        <stop offset="74%" stopColor="#C026D3" />
        <stop offset="100%" stopColor="#7A1387" />
      </linearGradient>
      <radialGradient id="ma-glow-marine" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#C7E2FF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-potions" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#E6FFB8" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#65A30D" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-astronomy" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#D6DCFF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-jewelry" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FCCFFF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#C026D3" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-coin" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFF5B3" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-energy" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFF9C4" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#EAB308" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-xp" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#CFE9FF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
      </radialGradient>
      <linearGradient id="ma-blueprint" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F2F9FF" />
        <stop offset="55%" stopColor="#C2E4FC" />
        <stop offset="100%" stopColor="#7EB9EB" />
      </linearGradient>
    </defs>
  );
}

function GroundShadow({ ry = 6, cy = 54, rx = 20 }: { rx?: number; ry?: number; cy?: number }) {
  return <ellipse cx="32" cy={cy} rx={rx} ry={ry} fill="url(#ma-shadow)" />;
}

const CHAIN_STYLE: Record<
  ChainId,
  { accent: string; soft: string; deep: string; glow: string; sparkle: string }
> = {
  bakery: { accent: '#F59E0B', soft: '#FFF1CC', deep: '#9E520E', glow: '#FFE29E', sparkle: '#FFE96A' },
  garden: { accent: '#22C55E', soft: '#D2FCE1', deep: '#145E32', glow: '#A6F5C4', sparkle: '#E0FFE8' },
  tools: { accent: '#EF4444', soft: '#FFE0E2', deep: '#8A1D26', glow: '#FFC2C7', sparkle: '#FFE6E8' },
  coffee: { accent: '#A66238', soft: '#F5E1CE', deep: '#4E2610', glow: '#EBC8A4', sparkle: '#FFEAC7' },
  football: { accent: '#16A34A', soft: '#CDF7DD', deep: '#0E5A2C', glow: '#99F0B9', sparkle: '#E8FFF0' },
  tech: { accent: '#0EA5E9', soft: '#D4F2FF', deep: '#0C4A6E', glow: '#A8E5FF', sparkle: '#E8F8FF' },
  dolls: { accent: '#EC4899', soft: '#FFE0F0', deep: '#831843', glow: '#FFC4E2', sparkle: '#FFF0F8' },
  penguins: { accent: '#06B6D4', soft: '#D4FAFF', deep: '#164E63', glow: '#A3F0FF', sparkle: '#F0FDFF' },
  art: { accent: '#9333EA', soft: '#F2E0FF', deep: '#581C87', glow: '#E2BDFF', sparkle: '#FBF0FF' },
  music: { accent: '#F43F5E', soft: '#FFE0E8', deep: '#881337', glow: '#FFC2D3', sparkle: '#FFF0F4' },
  picnic: { accent: '#F97316', soft: '#FFEAD6', deep: '#7C2D12', glow: '#FFD1A6', sparkle: '#FFF4E0' },
  camping: { accent: '#0D9488', soft: '#CDF7F0', deep: '#134E4A', glow: '#9BECE0', sparkle: '#E8FFFB' },
  marine: { accent: '#2563EB', soft: '#DCEBFF', deep: '#1E3A8A', glow: '#B8D6FF', sparkle: '#EEF6FF' },
  potions: { accent: '#65A30D', soft: '#EEFCCD', deep: '#365314', glow: '#D5F799', sparkle: '#F7FFE6' },
  astronomy: { accent: '#4F46E5', soft: '#E2E6FF', deep: '#312E81', glow: '#C4CCFF', sparkle: '#F0F2FF' },
  jewelry: { accent: '#C026D3', soft: '#FBE6FF', deep: '#701A75', glow: '#F2BFFF', sparkle: '#FFF0FF' },
  coin: { accent: '#F59E0B', soft: '#FFF6C2', deep: '#8C5006', glow: '#FFE785', sparkle: '#FFF9CC' },
  energy: { accent: '#EAB308', soft: '#FFF9C9', deep: '#854D0E', glow: '#FFEF8A', sparkle: '#FFFFFF' },
  xp: { accent: '#3B82F6', soft: '#DAEFFF', deep: '#1E3A8A', glow: '#A8D8FF', sparkle: '#F0F8FF' },
  boostEnergy: { accent: '#06B6D4', soft: '#CFFAFE', deep: '#155E75', glow: '#67E8F9', sparkle: '#FFFDF0' },
  boostRecharge: { accent: '#10B981', soft: '#D1FAE5', deep: '#065F46', glow: '#6EE7B7', sparkle: '#ECFFF6' },
  boostUpgrade: { accent: '#9333EA', soft: '#F3E8FF', deep: '#581C87', glow: '#E9D5FF', sparkle: '#FFF3B0' },
};

const PEDESTAL_COLORS: Partial<Record<ChainId, { ring: string; base: string; top: string }>> = {
  bakery: { ring: '#9E5A1E', base: '#E89B2D', top: '#FFF3CC' },
  garden: { ring: '#1F6B40', base: '#34AD64', top: '#D9FCE6' },
  tools: { ring: '#8F2933', base: '#E04652', top: '#FFE0E3' },
  coffee: { ring: '#572D17', base: '#A66238', top: '#F7E3D0' },
  football: { ring: '#145C36', base: '#27A15B', top: '#D5FCE4' },
  tech: { ring: '#184A78', base: '#2691D9', top: '#D6F0FF' },
  dolls: { ring: '#912D54', base: '#E65C92', top: '#FFE0EE' },
  penguins: { ring: '#185A78', base: '#2EA8D1', top: '#DDF9FF' },
  art: { ring: '#6A239E', base: '#A44DE8', top: '#F4E3FF' },
  music: { ring: '#9E3224', base: '#ED4E68', top: '#FFE3E8' },
  picnic: { ring: '#A6520F', base: '#F07D1E', top: '#FFEDCC' },
  camping: { ring: '#175244', base: '#209E8C', top: '#CCF7F0' },
  marine: { ring: '#1E3A8A', base: '#3B82F6', top: '#DBEAFE' },
  potions: { ring: '#365314', base: '#84CC16', top: '#ECFCCB' },
  astronomy: { ring: '#312E81', base: '#6366F1', top: '#E0E7FF' },
  jewelry: { ring: '#701A75', base: '#D946EF', top: '#FAE8FF' },
};

function TwinkleStar({
  x,
  y,
  r = 5,
  fill = '#FFE96A',
  stroke = S,
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const i = r * 0.34;
  return (
    <path
      d={`M${x} ${y - r} L${x + i} ${y - i} L${x + r} ${y} L${x + i} ${y + i} L${x} ${y + r} L${x - i} ${y + i} L${x - r} ${y} L${x - i} ${y - i} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={Math.max(1, r * 0.24)}
      strokeLinejoin="round"
    />
  );
}

function ItemStyleBackdrop({ chainId, level }: { chainId: ChainId; level: number }) {
  const cs = CHAIN_STYLE[chainId];
  const glowId = `url(#ma-glow-${chainId})`;
  return (
    <g>
      {/* Cohesive chain-colored radial aura behind every item */}
      <circle
        cx="32"
        cy="33"
        r={level >= 10 ? 31.5 : level >= 6 ? 31 : 28.5}
        fill={glowId}
        opacity={level >= 10 ? 0.92 : level >= 6 ? 0.72 : level >= 3 ? 0.56 : 0.42}
      />
      {level >= 2 && (
        <g>
          {/* Subtle Playducky 2.5D tinted enamel cushion linking items of the same chain */}
          <rect
            x={level >= 6 ? 5 : 6.5}
            y={level >= 6 ? 5.5 : 7}
            width={level >= 6 ? 54 : 51}
            height={level >= 6 ? 53 : 50}
            rx={level >= 6 ? 15 : 14}
            fill={cs.soft}
            opacity={level >= 10 ? 0.9 : level >= 6 ? 0.78 : level >= 4 ? 0.62 : 0.42}
            stroke={level >= 11 ? '#E11D48' : level >= 9 ? '#8B5CF6' : level >= 6 ? '#F5B82E' : cs.accent}
            strokeWidth={level >= 10 ? 2.8 : level >= 6 ? 2.4 : level >= 4 ? 1.9 : 1.3}
          />
          {level >= 4 && (
            <rect
              x={level >= 6 ? 8 : 9.5}
              y={level >= 6 ? 8.5 : 10}
              width={level >= 6 ? 48 : 45}
              height={level >= 6 ? 47 : 44}
              rx={level >= 6 ? 12 : 11}
              fill="url(#ma-item-shine)"
              stroke={level >= 10 ? '#FFE066' : cs.accent}
              strokeWidth={level >= 10 ? 1.9 : level >= 6 ? 1.4 : 0}
              strokeOpacity={level >= 10 ? 0.85 : 0.45}
            />
          )}
        </g>
      )}
    </g>
  );
}

function ItemTierSparkles({ chainId, level }: { chainId: ChainId; level: number }) {
  if (level < 4) return null;
  const cs = CHAIN_STYLE[chainId];
  return (
    <g pointerEvents="none">
      <TwinkleStar
        x={level >= 6 ? 53 : 52}
        y={level >= 6 ? 11 : 12}
        r={level >= 11 ? 6.4 : level >= 8 ? 5.8 : level >= 6 ? 4.8 : 3.8}
        fill={level >= 6 ? '#FFE96A' : cs.sparkle}
        stroke={S}
      />
      {level >= 6 && (
        <TwinkleStar
          x={11.5}
          y={13.5}
          r={level >= 10 ? 4.8 : level >= 8 ? 4.2 : 3.3}
          fill={level >= 11 ? '#FFF4A3' : cs.sparkle}
          stroke={cs.deep}
        />
      )}
      {level >= 8 && (
        <circle cx="53.5" cy="49" r={level >= 10 ? 2.6 : 2.2} fill="#FFF7B2" stroke={cs.deep} strokeWidth="0.9" />
      )}
      {level >= 10 && (
        <TwinkleStar
          x={11}
          y={50}
          r={level >= 12 ? 4.2 : 3.2}
          fill="#FFFFFF"
          stroke={level >= 12 ? '#D97706' : cs.deep}
        />
      )}
      {level >= 12 && (
        <TwinkleStar
          x={52.5}
          y={49.5}
          r={4.2}
          fill="#FFE96A"
          stroke={S}
        />
      )}
    </g>
  );
}

function GeneratorPedestal({ chainId }: { chainId: ChainId }) {
  const glowId = `url(#ma-glow-${chainId})`;
  const c = PEDESTAL_COLORS[chainId] ?? { ring: '#7A542F', base: '#C99658', top: '#FFF2D6' };
  return (
    <g>
      {/* Bright soft Playducky aura */}
      <circle cx="32" cy="33" r="32" fill={glowId} opacity="0.92" />
      {/* Bold dual-ring glossy enamel display medallion */}
      <ellipse cx="32" cy="57.2" rx="27.2" ry="7.2" fill={S} opacity="0.32" />
      <ellipse cx="32" cy="54.2" rx="26.2" ry="7.2" fill={c.ring} stroke={S} strokeWidth="2.3" />
      <ellipse cx="32" cy="52.6" rx="24.2" ry="5.8" fill={c.base} stroke={c.top} strokeWidth="0.9" strokeOpacity="0.6" />
      <ellipse cx="32" cy="51.6" rx="19.5" ry="3.8" fill={c.top} opacity="0.78" />
      {/* Curved specular sheen on front rim */}
      <path d="M16 55.8 Q28 58.6 42 56.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.55" />
      {/* Twin playful twinkling cartoon stars */}
      <TwinkleStar x={55} y={10.5} r={5.8} fill="#FFE96A" stroke={S} />
      <TwinkleStar x={10} y={14} r={3.5} fill="#FFFFFF" stroke={c.ring} />
    </g>
  );
}

function renderGenerator(chainId: ChainId) {
  switch (chainId) {
    case 'bakery': // Кошик пекаря — пухкий кошик з кухарським ковпаком, круасаном та пончиком!
      return (
        <g>
          <GeneratorPedestal chainId="bakery" />
          {/* Chubby curved wicker handle */}
          <path d="M12 31 C12 4 52 4 52 31" fill="none" stroke={S} strokeWidth="8.5" strokeLinecap="round" />
          <path d="M12 31 C12 4 52 4 52 31" fill="none" stroke="url(#ma-wicker)" strokeWidth="4.4" strokeLinecap="round" />
          {/* Puffy white cartoon chef hat tilted right */}
          <g transform="rotate(14 42 15)">
            <path d="M31 20 C27 17 28 9 35 10 C37 4 47 4 49 10 C55 9 57 17 52 20 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
            <rect x="33" y="18.5" width="18" height="6" rx="2.5" fill="#FFFFFF" stroke={S} strokeWidth="2.3" />
          </g>
          {/* Giant golden croissant peeking left */}
          <path d="M8 29 C8 16 20 11 30 16 C33 19 32 28 24 30 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.7" strokeLinejoin="round" />
          <path d="M15 16 L18 27 M22 14 L23 26" stroke="#A65E14" strokeWidth="2.2" strokeLinecap="round" />
          {/* Pink frosted donut peeking center */}
          <circle cx="33" cy="24" r="9.5" fill="url(#ma-pink)" stroke={S} strokeWidth="2.6" />
          <circle cx="33" cy="24" r="3" fill="#FFF7E6" stroke={S} strokeWidth="2" />
          <rect x="27" y="19" width="4" height="2" rx="1" transform="rotate(20 27 19)" fill="#FFE96A" />
          <rect x="36" y="18.5" width="4" height="2" rx="1" transform="rotate(-25 36 18.5)" fill="#7EF2B2" />
          {/* Big chunky woven basket */}
          <path d="M5 29 H59 L51.5 53 C50.5 56 47.8 57.5 44.5 57.5 H19.5 C16.2 57.5 13.5 56 12.5 53 Z" fill="url(#ma-wicker)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M9.5 38 H54.5 M11.5 46.5 H52.5" stroke="#7A4212" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
          <path d="M18 33 L21 55 M27 33 L28 56 M37 33 L36 56 M46 33 L43 55" stroke="#FFE0A3" strokeWidth="1.9" opacity="0.55" />
          {/* Plump rounded basket rim */}
          <rect x="3.5" y="25.5" width="57" height="9.5" rx="4.8" fill="url(#ma-crust)" stroke={S} strokeWidth="2.8" />
          <ellipse cx="22" cy="29" rx="11" ry="2.2" fill="#FFFFFF" opacity="0.55" />
          {/* Iconic scalloped berry cloth + cute white dots */}
          <path d="M17 28.5 H47 L44.5 43.5 Q40 40 36 44 Q32 40 28 44 Q24 40 19.5 43.5 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="25" cy="34.5" r="2.1" fill="#FFFFFF" opacity="0.85" />
          <circle cx="32" cy="37.5" r="2.1" fill="#FFFFFF" opacity="0.85" />
          <circle cx="39" cy="34.5" r="2.1" fill="#FFFFFF" opacity="0.85" />
        </g>
      );

    case 'garden': // Садова лійка — абсолютно унікальний силует із соняшником та сонечком!
      return (
        <g>
          <GeneratorPedestal chainId="garden" />
          {/* Big curved cream-mint handle left */}
          <path d="M19 29 C2 28 2 49 20 50" fill="none" stroke={S} strokeWidth="8.2" strokeLinecap="round" />
          <path d="M19 29 C2 28 2 49 20 50" fill="none" stroke="#85E6B0" strokeWidth="4" strokeLinecap="round" />
          {/* Angled brass watering spout right */}
          <path d="M44 43 L56 26 L60 30 L47 49 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <ellipse cx="58.5" cy="26.5" rx="4.5" ry="6.2" transform="rotate(-38 58.5 26.5)" fill="url(#ma-brass)" stroke={S} strokeWidth="2.4" />
          {/* Water droplets splashing joyfully */}
          <circle cx="62" cy="19" r="2" fill="#6ED7FA" stroke={S} strokeWidth="1" />
          <circle cx="57" cy="15" r="1.5" fill="#9EE7FF" />
          {/* Giant smiling yellow sunflower bursting out the top */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse key={deg} cx="32" cy="7.5" rx="3.8" ry="6.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" transform={`rotate(${deg} 32 15.5)`} />
          ))}
          <circle cx="32" cy="15.5" r="6.8" fill="url(#ma-coffee)" stroke={S} strokeWidth="2.2" />
          <circle cx="29.8" cy="14.5" r="1.2" fill="#FFFFFF" />
          <circle cx="34.2" cy="14.5" r="1.2" fill="#FFFFFF" />
          <path d="M29.5 17.5 Q32 20 34.5 17.5" stroke="#FFE9A8" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Plump rounded watering can body */}
          <path d="M16 25 H48 L50 51.5 C50 55 46.5 57.5 42 57.5 H22 C17.5 57.5 14 55 14 51.5 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          {/* Bright rim collar */}
          <rect x="13" y="22.5" width="38" height="7" rx="3.5" fill="#9CF2BC" stroke={S} strokeWidth="2.5" />
          {/* Cute glossy pink tulip sticker on can front */}
          <path d="M24 37 C23.5 45 27.5 48.5 32 48.5 C36.5 48.5 40.5 45 40 37 L35.5 40.5 L32 33 L28.5 40.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Cute tiny cartoon ladybug on the rim */}
          <circle cx="19" cy="24.5" r="3.8" fill="url(#ma-red)" stroke={S} strokeWidth="1.6" />
          <circle cx="17.8" cy="24.2" r="0.9" fill={S} />
          <circle cx="20.4" cy="24.8" r="0.9" fill={S} />
          {/* Glossy bean highlight */}
          <ellipse cx="22" cy="36" rx="2.6" ry="6.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-6 22 36)" />
        </g>
      );

    case 'tools': // Скринька майстра — мультяшна червона скринька, з якої стирчать молоток і ключ!
      return (
        <g>
          <GeneratorPedestal chainId="tools" />
          {/* Giant cartoon wrench shooting out top-left */}
          <g transform="rotate(-30 22 18)">
            <rect x="18" y="8" width="8.5" height="22" rx="3" fill="url(#ma-steel)" stroke={S} strokeWidth="2.5" />
            <circle cx="22.2" cy="7.5" r="7.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.5" />
            <rect x="19.5" y="1.5" width="5.5" height="7" fill="#FFF7E6" />
          </g>
          {/* Chunky wooden hammer shooting out top-right */}
          <g transform="rotate(26 42 18)">
            <rect x="38.5" y="12" width="7" height="20" rx="2.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" />
            <path d="M31 6 H52 C54.5 6 55.5 9 54 12.5 L49 12 L47 14.5 H31 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
          {/* Bold arched handle */}
          <path d="M19 26 C19 13 45 13 45 26" fill="none" stroke={S} strokeWidth="7.5" strokeLinecap="round" />
          <path d="M19 26 C19 13 45 13 45 26" fill="none" stroke="url(#ma-gold)" strokeWidth="3.8" strokeLinecap="round" />
          {/* Bulging tilted lid showing golden glow */}
          <path d="M4.5 29 L10.5 18.5 H53.5 L59.5 29 Z" fill="url(#ma-red)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M13 22 H37" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          {/* Chunky 3D crimson body */}
          <rect x="4.5" y="28.5" width="55" height="28.5" rx="6" fill="url(#ma-red)" stroke={S} strokeWidth="3" />
          {/* Playful yellow hazard trim band */}
          <rect x="6" y="45" width="52" height="6.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <path d="M14 45 L18 51.5 M26 45 L30 51.5 M38 45 L42 51.5 M50 45 L54 51.5" stroke={S} strokeWidth="2.2" opacity="0.7" />
          {/* Glossy steel corners */}
          <rect x="4.5" y="28.5" width="6.5" height="28.5" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="1.8" />
          <rect x="53" y="28.5" width="6.5" height="28.5" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="1.8" />
          {/* Giant cartoon golden padlock latch */}
          <rect x="24" y="25" width="16" height="15" rx="4" fill="url(#ma-brass)" stroke={S} strokeWidth="2.7" />
          <circle cx="32" cy="31.5" r="2.8" fill={S} />
          <path d="M32 32.5 V36.5" stroke={S} strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="28.5" cy="28" rx="3" ry="1.3" fill="#FFFFFF" opacity="0.8" />
        </g>
      );

    case 'coffee': // Кавоварка — ретро-капучинатор у мультяшному стилі з хмарками пари!
      return (
        <g>
          <GeneratorPedestal chainId="coffee" />
          {/* Puffy white cartoon steam clouds */}
          <circle cx="21" cy="7.5" r="4.5" fill="#FFFFFF" stroke="#B5C7D3" strokeWidth="1.4" />
          <circle cx="26" cy="5.5" r="3.5" fill="#FFFFFF" />
          <circle cx="43" cy="6.5" r="4.2" fill="#FFFFFF" stroke="#B5C7D3" strokeWidth="1.4" />
          {/* Cute domed brass-teal retro coffee body */}
          <path d="M9 22 C9 12 18 9 32 9 C46 9 55 12 55 22 V50.5 C55 54.5 51.5 57 47 57 H17 C12.5 57 9 54.5 9 50.5 Z" fill="url(#ma-copper)" stroke={S} strokeWidth="3" />
          {/* Cream rounded top face with big cheerful dial gauge */}
          <rect x="13" y="13" width="38" height="15" rx="5.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <circle cx="32" cy="20.5" r="6.5" fill="#FFFFFF" stroke={S} strokeWidth="2.2" />
          <line x1="32" y1="20.5" x2="36" y2="16.5" stroke="#DE4652" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="20.5" r="1.8" fill={S} />
          <circle cx="20" cy="20.5" r="3.2" fill="#32D682" stroke={S} strokeWidth="1.6" />
          <circle cx="44" cy="20.5" r="3.2" fill="#FF6B78" stroke={S} strokeWidth="1.6" />
          {/* Recessed dark brew arch */}
          <rect x="15" y="30" width="34" height="21" rx="5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          {/* Chunky metallic portafilter sticking boldly right */}
          <rect x="25" y="28" width="14" height="6" rx="2.2" fill="url(#ma-steel)" stroke={S} strokeWidth="2" />
          <path d="M39 31 L59 34" stroke={S} strokeWidth="6.8" strokeLinecap="round" />
          <path d="M39 31 L58 33.8" stroke="#D9984C" strokeWidth="3" strokeLinecap="round" />
          {/* Pouring golden crema stream */}
          <path d="M30 34 V41 M34 34 V41" stroke="#F5BA54" strokeWidth="2.5" strokeLinecap="round" />
          {/* Big white mug with heart logo */}
          <path d="M22 40 H42 L39 51 H25 Z" fill="#FFFFFF" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M32 48.2 C29.5 46.2 29.5 43.2 31.2 43.2 C32 43.2 32 44.2 32 44.2 C32 44.2 32.3 43.2 33 43.2 C34.8 43.2 34.8 46.2 32 48.2 Z" fill="#DE4652" />
          {/* Thick chrome drip tray base */}
          <rect x="6" y="50" width="52" height="7.5" rx="3.8" fill="url(#ma-steel)" stroke={S} strokeWidth="2.6" />
          <ellipse cx="22" cy="12" rx="9" ry="2" fill="#FFFFFF" opacity="0.6" />
        </g>
      );

    case 'football': // Спортивна сумка — гігантський футбольний м'яч визирає з розстібнутого баула!
      return (
        <g>
          <GeneratorPedestal chainId="football" />
          {/* Big bouncing classic soccer ball bursting out the top! */}
          <circle cx="32" cy="19.5" r="15.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.9" />
          <polygon points="32,10.5 39,15.5 36.2,23.5 27.8,23.5 25,15.5" fill="#1F2933" stroke={S} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M32 10.5 V4.5 M39 15.5 L46 13 M36.2 23.5 L41 29 M27.8 23.5 L23 29 M25 15.5 L18 13" stroke="#1F2933" strokeWidth="2.2" />
          <ellipse cx="24" cy="11.5" rx="4.5" ry="2.2" fill="#FFFFFF" opacity="0.82" transform="rotate(-32 24 11.5)" />
          {/* Thick curved black strap handle */}
          <path d="M12 31 C6 25 9 17 15 19" fill="none" stroke={S} strokeWidth="6" strokeLinecap="round" />
          <path d="M52 31 C58 25 55 17 49 19" fill="none" stroke={S} strokeWidth="6" strokeLinecap="round" />
          {/* Plump rounded emerald stadium duffel */}
          <path d="M5 31 C5 26 10 24.5 16 24.5 H48 C54 24.5 59 26 59 31 V50 C59 54.5 54.5 57.5 49 57.5 H15 C9.5 57.5 5 54.5 5 50 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="3" />
          {/* Bold white-gold varsity stripe */}
          <rect x="6.2" y="34" width="51.6" height="8" fill="#FFFFFF" stroke={S} strokeWidth="1.6" />
          <rect x="6.2" y="36.8" width="51.6" height="2.6" fill="url(#ma-gold)" />
          {/* Gold trophy star emblem on front */}
          <circle cx="32" cy="41.5" r="9.5" fill="url(#ma-brass)" stroke={S} strokeWidth="2.5" />
          <polygon points="32,35.5 33.8,39.5 38,39.8 34.8,42.5 35.8,46.8 32,44.5 28.2,46.8 29.2,42.5 26,39.8 30.2,39.5" fill="#FFFFFF" stroke="#9C5714" strokeWidth="0.9" />
          {/* Golden zipper charm dangling right */}
          <path d="M50 28 V38" stroke={S} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="50" cy="40" r="3.6" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
        </g>
      );

    case 'tech': // Робот-бокс гаджетів — милий мультяшний робот-монітор з вічками!
      return (
        <g>
          <GeneratorPedestal chainId="tech" />
          {/* Bouncy cartoon antenna with glowing orb */}
          <line x1="32" y1="13.5" x2="32" y2="5.5" stroke={S} strokeWidth="5.2" strokeLinecap="round" />
          <line x1="32" y1="13.5" x2="32" y2="5.5" stroke="url(#ma-steel)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="5.5" r="4.8" fill="#FFE94F" stroke={S} strokeWidth="2.2" />
          <circle cx="30.5" cy="4" r="1.4" fill="#FFFFFF" />
          {/* Cute chunky side headphone ears */}
          <rect x="2.5" y="26.5" width="7.5" height="17" rx="3.8" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" />
          <rect x="54" y="26.5" width="7.5" height="17" rx="3.8" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" />
          {/* Big rounded sky-blue robot head body */}
          <rect x="8.5" y="13.5" width="47" height="43.5" rx="13" fill="url(#ma-blue)" stroke={S} strokeWidth="3" />
          <ellipse cx="22" cy="17.5" rx="10" ry="2.6" fill="#FFFFFF" opacity="0.58" />
          {/* Dark glossy rounded face visor */}
          <rect x="14" y="20" width="36" height="21.5" rx="7" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          {/* Happy winking pixel robot eyes (^ ^) & smile */}
          <path d="M21 31 Q24.5 24.5 28 31" stroke="#62F5FF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M36 31 Q39.5 24.5 43 31" stroke="#62F5FF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M28.5 35.5 Q32 38.5 35.5 35.5" stroke="#52F29D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Cute glossy arcade buttons on belly */}
          <circle cx="21" cy="49" r="4" fill="url(#ma-red)" stroke={S} strokeWidth="1.9" />
          <circle cx="32" cy="49" r="4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <circle cx="43" cy="49" r="4" fill="#4CE88A" stroke={S} strokeWidth="1.9" />
          {/* Tiny button shines */}
          <circle cx="19.8" cy="47.7" r="1.1" fill="#FFFFFF" />
          <circle cx="30.8" cy="47.7" r="1.1" fill="#FFFFFF" />
          <circle cx="41.8" cy="47.7" r="1.1" fill="#FFFFFF" />
        </g>
      );

    case 'dolls': // Скриня іграшок — рожевий будиночок-скриня з ведмедиком, зайчиком і гігантським бантом!
      return (
        <g>
          <GeneratorPedestal chainId="dolls" />
          {/* Adorable plush bunny ears peeking left */}
          <ellipse cx="17" cy="14" rx="4.4" ry="9.5" transform="rotate(-22 17 14)" fill="#FFFFFF" stroke={S} strokeWidth="2.5" />
          <ellipse cx="17" cy="14.5" rx="2" ry="5.5" transform="rotate(-22 17 14.5)" fill="#FF9DC1" />
          {/* Cute teddy bear head peeking right */}
          <circle cx="45" cy="14" r="4.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" />
          <circle cx="48" cy="20" r="8.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.5" />
          <ellipse cx="48" cy="22" rx="4.2" ry="3.2" fill="#FFF0D9" />
          <circle cx="45.2" cy="18.2" r="1.3" fill={S} />
          <circle cx="50.8" cy="18.2" r="1.3" fill={S} />
          <circle cx="48" cy="21.2" r="1.5" fill={S} />
          {/* Scalloped rounded storybook pink gift box */}
          <rect x="6.5" y="26.5" width="51" height="30.5" rx="9" fill="url(#ma-pink)" stroke={S} strokeWidth="3" />
          {/* Fluffy white cream scalloped lid */}
          <path d="M5 26 C5 18 11 16 17 16 H47 C53 16 59 18 59 26 Q53 31 47 26 Q41 31 35 26 Q29 31 23 26 Q17 31 11 26 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.7" strokeLinejoin="round" />
          {/* Huge vertical satin golden ribbon */}
          <rect x="27" y="16" width="10" height="41" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
          {/* Giant puffy cartoon satin bow */}
          <path d="M32 17 C20 5 11 14 19.5 21 C25.5 24 32 17 32 17 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 17 C44 5 53 14 44.5 21 C38.5 24 32 17 32 17 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="17.5" r="5" fill="#FFF3A8" stroke={S} strokeWidth="2.3" />
          {/* Cute glowing white heart sticker */}
          <path d="M16.5 47.5 C11.5 43.5 11.5 38 15.2 38 C16.4 38 16.5 39.5 16.5 39.5 C16.5 39.5 17 38 18.2 38 C22 38 21.5 43.5 16.5 47.5 Z" fill="#FFFFFF" stroke={S} strokeWidth="1.8" />
          {/* Floating mini star sparkle */}
          <circle cx="48" cy="40" r="2.8" fill="#FFE96A" stroke={S} strokeWidth="1.4" />
        </g>
      );

    case 'art': // Мольберт художника — яскравий дерев'яний мольберт із веселковим полотном і палітрою!
      return (
        <g>
          <GeneratorPedestal chainId="art" />
          {/* Wooden A-frame easel legs */}
          <path d="M22 44 L13 57 M42 44 L51 57 M32 45 V56" stroke={S} strokeWidth="6.8" strokeLinecap="round" />
          <path d="M22 44 L13 57 M42 44 L51 57 M32 45 V56" stroke="url(#ma-crust)" strokeWidth="3.2" strokeLinecap="round" />
          {/* Giant paintbrush peeking top-right */}
          <g transform="rotate(24 46 18)">
            <rect x="44" y="6" width="5.5" height="24" rx="2.5" fill="url(#ma-purple)" stroke={S} strokeWidth="2.2" />
            <path d="M43 10 Q46.5 1 50 10 Z" fill="#FFE066" stroke={S} strokeWidth="2" />
          </g>
          {/* Chunky wooden easel frame holding cream canvas */}
          <rect x="11" y="12" width="40" height="33" rx="5.5" fill="url(#ma-cream)" stroke={S} strokeWidth="3" />
          <rect x="14.5" y="15.5" width="33" height="24" rx="3" fill="#FFFDF8" stroke="#D9C8AA" strokeWidth="1.4" />
          {/* Playful rainbow hill painting inside canvas */}
          <path d="M16 34 Q24 22 33 29 Q40 24 46 33 V39 H16 Z" fill="#7AE582" />
          <circle cx="24" cy="22" r="4.8" fill="url(#ma-gold)" />
          <path d="M27 25 Q35 16 44 25" fill="none" stroke="url(#ma-pink)" strokeWidth="3" strokeLinecap="round" />
          {/* Bottom wooden shelf ledge */}
          <rect x="8.5" y="42" width="45" height="6.2" rx="3" fill="url(#ma-crust)" stroke={S} strokeWidth="2.6" />
          {/* Cute paint palette overlapping bottom-left */}
          <ellipse cx="20" cy="41.5" rx="11.5" ry="8.5" fill="#FDE8C8" stroke={S} strokeWidth="2.4" />
          <circle cx="15" cy="39" r="2.6" fill="#EE4B6A" />
          <circle cx="20" cy="36.5" r="2.6" fill="#F9BC2B" />
          <circle cx="25.5" cy="39" r="2.6" fill="#398AD1" />
          <circle cx="22.5" cy="44" r="2.4" fill="#3AA862" />
          <circle cx="14.5" cy="44.5" r="2.1" fill="#9D4EDD" />
        </g>
      );

    case 'music': // Музична скринька — святкова червоно-золота скринька з нотками!
      return (
        <g>
          <GeneratorPedestal chainId="music" />
          {/* Floating happy music notes */}
          <g fill="#E05A47" stroke={S} strokeWidth="1.5">
            <ellipse cx="15" cy="14" rx="4.2" ry="3.2" transform="rotate(-18 15 14)" />
            <path d="M18.5 13 V4.5 L25 6.5 V9.5 L18.5 7.5" stroke={S} strokeWidth="2.2" fill="#FFE066" strokeLinejoin="round" />
            <ellipse cx="47" cy="11.5" rx="4" ry="3" transform="rotate(-18 47 11.5)" fill="#9D4EDD" />
            <path d="M50.5 10.5 V3.5" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Open tilted golden scalloped lid */}
          <path d="M7 28 L12 15.5 H52 L57 28 Z" fill="url(#ma-red)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M14 21 H42" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.55" />
          {/* Big golden turntable cylinder inside */}
          <rect x="17" y="21" width="30" height="8" rx="4" fill="url(#ma-brass)" stroke={S} strokeWidth="2.2" />
          {/* Chunky crimson-brass music box body */}
          <rect x="7" y="27.5" width="50" height="29" rx="7" fill="url(#ma-red)" stroke={S} strokeWidth="3" />
          {/* Golden front trim band */}
          <rect x="8.5" y="46.5" width="47" height="5.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          {/* Winding brass crank key right */}
          <path d="M57 39 H62 V32" fill="none" stroke={S} strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M57 39 H62 V32" fill="none" stroke="url(#ma-gold)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Cute glowing emblem badge with big treble note */}
          <circle cx="32" cy="39.5" r="9.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.5" />
          <ellipse cx="29.5" cy="43" rx="3.4" ry="2.6" transform="rotate(-18 29.5 43)" fill="#E05A47" stroke={S} strokeWidth="1.5" />
          <path d="M32.5 42 V33.5 L38 35.5" stroke={S} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'picnic': // Кошик для пікніка — картатий червоно-білий кошик із фруктами!
      return (
        <g>
          <GeneratorPedestal chainId="picnic" />
          {/* Big arched wicker handle */}
          <path d="M13 30 C13 5 51 5 51 30" fill="none" stroke={S} strokeWidth="8.2" strokeLinecap="round" />
          <path d="M13 30 C13 5 51 5 51 30" fill="none" stroke="url(#ma-wicker)" strokeWidth="4.2" strokeLinecap="round" />
          {/* Juicy fruits bursting out top */}
          <circle cx="21" cy="24" r="9" fill="url(#ma-red)" stroke={S} strokeWidth="2.5" />
          <path d="M21 15 Q24 10 28 12" fill="none" stroke={S} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="26.5" cy="14" rx="4.2" ry="2.3" transform="rotate(-24 26.5 14)" fill="#59C96E" stroke={S} strokeWidth="1.6" />
          <circle cx="36" cy="22" r="9.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" />
          <circle cx="46" cy="25" r="7.5" fill="url(#ma-purple)" stroke={S} strokeWidth="2.4" />
          <circle cx="42" cy="21" r="2.8" fill="#B575E0" />
          {/* Chunky woven basket base */}
          <path d="M5 30 H59 L53 54 C52 56.5 49.5 57.5 46 57.5 H18 C14.5 57.5 12 56.5 11 54 Z" fill="url(#ma-wicker)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          {/* Playful checkered picnic blanket hanging across front */}
          <path d="M14 29 H50 V45 Q41 42 32 45 Q23 42 14 45 Z" fill="#FFFFFF" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="14.8" y="29.8" width="9" height="14" fill="#F25C69" opacity="0.88" />
          <rect x="32" y="29.8" width="9" height="14" fill="#F25C69" opacity="0.88" />
          <rect x="14.8" y="34" width="34.4" height="5.2" fill="#F25C69" opacity="0.55" />
          {/* Plump rounded rim */}
          <rect x="3.5" y="26.5" width="57" height="7.5" rx="3.8" fill="url(#ma-crust)" stroke={S} strokeWidth="2.7" />
          <ellipse cx="22" cy="29.2" rx="10" ry="1.8" fill="#FFFFFF" opacity="0.5" />
        </g>
      );

    case 'camping': // Рюкзак туриста — пухкий смарагдовий похідний рюкзак із карематом і компасом!
      return (
        <g>
          <GeneratorPedestal chainId="camping" />
          {/* Rolled sunny-orange sleeping mat strapped on top */}
          <rect x="13" y="8" width="38" height="13" rx="6.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.8" />
          <ellipse cx="18" cy="14.5" rx="3.8" ry="5.5" fill="#FFE0B0" stroke={S} strokeWidth="2" />
          <path d="M18 11.5 Q20 14.5 18 17.5" fill="none" stroke={S} strokeWidth="1.6" strokeLinecap="round" />
          {/* Side leather strap buckles */}
          <rect x="21" y="7" width="4.5" height="15" rx="1.5" fill={S} />
          <rect x="38.5" y="7" width="4.5" height="15" rx="1.5" fill={S} />
          {/* Chunky teal-emerald adventurer backpack body */}
          <rect x="9" y="18.5" width="46" height="39" rx="14" fill="url(#ma-emerald)" stroke={S} strokeWidth="3" />
          {/* Rounded side pouches */}
          <rect x="3.5" y="32" width="7.5" height="18" rx="3.8" fill="url(#ma-green)" stroke={S} strokeWidth="2.4" />
          <rect x="53" y="32" width="7.5" height="18" rx="3.8" fill="url(#ma-green)" stroke={S} strokeWidth="2.4" />
          {/* Cozy curved top flap */}
          <path d="M10 25 C10 18.5 16 17 24 17 H40 C48 17 54 18.5 54 25 V31 Q32 39 10 31 Z" fill="#247A65" stroke={S} strokeWidth="2.6" />
          {/* Big golden brass straps + buckles */}
          <rect x="19" y="21" width="5.5" height="20" rx="2" fill="url(#ma-crust)" stroke={S} strokeWidth="2" />
          <rect x="39.5" y="21" width="5.5" height="20" rx="2" fill="url(#ma-crust)" stroke={S} strokeWidth="2" />
          <rect x="18" y="34" width="7.5" height="6" rx="1.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <rect x="38.5" y="34" width="7.5" height="6" rx="1.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          {/* Cute glowing compass patch front */}
          <circle cx="32" cy="46.5" r="7.8" fill="#FFFDF5" stroke={S} strokeWidth="2.2" />
          <polygon points="32,40.5 34.5,46.5 32,52.5 29.5,46.5" fill="#DE4652" />
          <polygon points="32,46.5 34.5,46.5 32,52.5 29.5,46.5" fill="#2E7D6B" />
          <circle cx="32" cy="46.5" r="1.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1" />
        </g>
      );

    case 'marine': // Скриня моряка — морська кобальтова скриня з перлиною й якорем!
      return (
        <g>
          <GeneratorPedestal chainId="marine" />
          {/* Curved vaulted chest lid */}
          <path d="M8 29 C8 13 18 10 32 10 C46 10 56 13 56 29 Z" fill="url(#ma-marine)" stroke={S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M16 17 Q32 12 48 17" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55" />
          {/* Chunky navy-cobalt chest body */}
          <rect x="8" y="27" width="48" height="29" rx="8" fill="url(#ma-marine)" stroke={S} strokeWidth="3" />
          {/* Brass horizontal & vertical bands */}
          <rect x="17" y="12" width="6" height="44" rx="1.5" fill="url(#ma-brass)" stroke={S} strokeWidth="1.9" />
          <rect x="41" y="12" width="6" height="44" rx="1.5" fill="url(#ma-brass)" stroke={S} strokeWidth="1.9" />
          <rect x="6" y="25" width="52" height="6" rx="2.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
          {/* Glowing pearl medallion lock */}
          <circle cx="32" cy="29.5" r="7" fill="url(#ma-brass)" stroke={S} strokeWidth="2.2" />
          <circle cx="32" cy="29.5" r="3.8" fill="#F0F8FF" stroke="#1E3A8A" strokeWidth="1.2" />
          {/* Cute white anchor emblem */}
          <path d="M32 39 V50 M27 42 H37 M26 47 C26 51.5 38 51.5 38 47" stroke="#DBEAFE" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      );

    case 'potions': // Котел алхіміка — пухкий лаймово-смарагдовий котел із бульбашками!
      return (
        <g>
          <GeneratorPedestal chainId="potions" />
          {/* Bubbling magical potion spheres floating up */}
          <circle cx="24" cy="14" r="5" fill="url(#ma-lime)" stroke={S} strokeWidth="2" />
          <circle cx="36" cy="9.5" r="4.2" fill="#D9F99D" stroke={S} strokeWidth="1.9" />
          <circle cx="43" cy="17" r="3.2" fill="url(#ma-lime)" stroke={S} strokeWidth="1.7" />
          {/* Side cauldron handles */}
          <circle cx="9.5" cy="34" r="6" fill="none" stroke="url(#ma-brass)" strokeWidth="4" />
          <circle cx="54.5" cy="34" r="6" fill="none" stroke="url(#ma-brass)" strokeWidth="4" />
          {/* Plump iron-emerald cauldron body */}
          <ellipse cx="32" cy="39" rx="22" ry="18.5" fill="#2F3B27" stroke={S} strokeWidth="3" />
          {/* Glowing lime elixir surface peeking out */}
          <ellipse cx="32" cy="23.5" rx="19" ry="7" fill="url(#ma-lime)" stroke={S} strokeWidth="2.5" />
          {/* Thick brass collar rim */}
          <ellipse cx="32" cy="24.5" rx="20.5" ry="6.2" fill="none" stroke="url(#ma-brass)" strokeWidth="3" />
          {/* Glowing alchemy rune drop on front */}
          <path d="M32 33 C26 41 25 46 32 49 C39 46 38 41 32 33 Z" fill="url(#ma-lime)" stroke={S} strokeWidth="2" />
          <ellipse cx="29.5" cy="42" rx="1.6" ry="3" fill="#FFFFFF" opacity="0.65" />
        </g>
      );

    case 'astronomy': // Зоряний телескоп — блискучий індиго-золотий телескоп на тринозі!
      return (
        <g>
          <GeneratorPedestal chainId="astronomy" />
          {/* Sturdy brass tripod legs */}
          <path d="M31 37 L16 55.5 M33 37 L48 55.5 M32 37 V56" stroke="url(#ma-brass)" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M31 37 L16 55.5 M33 37 L48 55.5 M32 37 V56" stroke={S} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
          {/* Main tilted indigo telescope barrel */}
          <g transform="rotate(-32 32 28)">
            <rect x="8" y="21" width="44" height="14" rx="5" fill="url(#ma-indigo)" stroke={S} strokeWidth="2.8" />
            <rect x="18" y="20" width="5" height="16" rx="1.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
            <rect x="37" y="19" width="6" height="18" rx="2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
            {/* Wide glowing glass lens */}
            <ellipse cx="52" cy="28" rx="5" ry="9" fill="#E0E7FF" stroke={S} strokeWidth="2.4" />
            <ellipse cx="52.5" cy="26" rx="2" ry="4" fill="#FFFFFF" opacity="0.85" />
            <line x1="15" y1="24.5" x2="34" y2="24.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
          </g>
          {/* Floating little crescent star accent */}
          <circle cx="32" cy="37" r="4.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
        </g>
      );

    case 'jewelry': // Ювелірна скринька — розкішна маджента-скринька з короною!
      return (
        <g>
          <GeneratorPedestal chainId="jewelry" />
          {/* Open lid behind box */}
          <path d="M10 26 L16 10 H48 L54 26 Z" fill="url(#ma-magenta)" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M15 24 L19 13 H45 L49 24 Z" fill="#FAE8FF" stroke={S} strokeWidth="1.6" />
          {/* Golden gem crown peeking out of velvet box */}
          <path d="M21 26 L23 16 L28 21 L32 13 L36 21 L41 16 L43 26 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="32" cy="21.5" r="2.8" fill="url(#ma-magenta)" stroke="#FFFFFF" strokeWidth="1" />
          {/* Plush rounded jewelry chest base */}
          <rect x="7" y="27" width="50" height="28" rx="8" fill="url(#ma-magenta)" stroke={S} strokeWidth="3" />
          {/* Golden front trim and diamond clasp */}
          <rect x="7" y="26" width="50" height="6" rx="2.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
          <polygon points="32,33 38,41 32,49 26,41" fill="#FAE8FF" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="32,36 35,41 32,46 29,41" fill="url(#ma-magenta)" />
          <line x1="13" y1="36" x2="21" y2="36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        </g>
      );

    case 'penguins': // Крижане іглу з величезним усміхненим пінгвінчиком!
    default:
      return (
        <g>
          <GeneratorPedestal chainId="penguins" />
          {/* Chunky rounded cartoon glacier igloo dome */}
          <path d="M5 47 C5 18 17 7 32 7 C47 7 59 18 59 47 C59 53.5 54.5 57.5 48 57.5 H16 C9.5 57.5 5 53.5 5 47 Z" fill="url(#ma-ice)" stroke={S} strokeWidth="3" />
          {/* Ice block grid lines */}
          <path d="M11 23 H53 M7 35 H57 M32 7 V23 M20 23 V35 M44 23 V35" stroke="#4AA8CC" strokeWidth="2" opacity="0.65" />
          {/* Bright snow highlight cap */}
          <path d="M13 18 C18 11 25 9 32 9 C36 9 39 10 42 12" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" fill="none" opacity="0.88" />
          {/* Deep sapphire igloo arch doorway */}
          <path d="M14 57 V38 C14 27 22 22 32 22 C42 22 50 27 50 38 V57 Z" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2.5" />
          {/* Oversized super-cute chubby cartoon penguin mascot popping out! */}
          <ellipse cx="32" cy="42.5" rx="14.5" ry="15" fill="url(#ma-slate)" stroke={S} strokeWidth="2.7" />
          {/* Playful waving flippers */}
          <ellipse cx="16.5" cy="42" rx="4.2" ry="8" transform="rotate(-35 16.5 42)" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="47.5" cy="42" rx="4.2" ry="8" transform="rotate(35 47.5 42)" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          {/* Fluffy white belly */}
          <ellipse cx="32" cy="46" rx="9.2" ry="10.2" fill="#FFFFFF" />
          {/* Cozy red knitted scarf */}
          <path d="M20 44 Q32 49 44 44" stroke="url(#ma-red)" strokeWidth="5.2" strokeLinecap="round" fill="none" />
          <rect x="37.5" y="45" width="5.2" height="9" rx="2" fill="url(#ma-red)" stroke={S} strokeWidth="1.6" />
          {/* Big adorable cartoon eyes + pink rosy cheeks */}
          <circle cx="26.5" cy="36.5" r="3.4" fill="#FFFFFF" />
          <circle cx="37.5" cy="36.5" r="3.4" fill="#FFFFFF" />
          <circle cx="27" cy="36.8" r="1.9" fill={S} />
          <circle cx="37" cy="36.8" r="1.9" fill={S} />
          <circle cx="27.6" cy="35.8" r="0.8" fill="#FFFFFF" />
          <circle cx="37.6" cy="35.8" r="0.8" fill="#FFFFFF" />
          <ellipse cx="22.5" cy="40.5" rx="2.3" ry="1.4" fill="#FF9EB5" opacity="0.8" />
          <ellipse cx="41.5" cy="40.5" rx="2.3" ry="1.4" fill="#FF9EB5" opacity="0.8" />
          {/* Plump sunny orange beak */}
          <polygon points="27.5,38.8 36.5,38.8 32,45.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Tiny snowflake sparkle left */}
          <path d="M12 12 L13.2 14.8 L16 16 L13.2 17.2 L12 20 L10.8 17.2 L8 16 L10.8 14.8 Z" fill="#FFFFFF" stroke="#4AA8CC" strokeWidth="1" />
        </g>
      );
  }
}

function renderBakery(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={16} />
          <path d="M22 18 L18 10 H46 L42 18" fill="url(#ma-cream)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M19 19 C14 26 13 48 19 53 H45 C51 48 50 26 45 19 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="21" y="15.5" width="22" height="5" rx="2.5" fill="url(#ma-crust)" stroke={S} strokeWidth="1.9" />
          <path d="M32 30 V43 M27.5 33.5 L32 30 L36.5 33.5 M27 38.5 L32 35 L37 38.5" stroke="#D99B3D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M20 26 C18 33 18 40 20 45" stroke="url(#ma-gloss)" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={21} cy={52} />
          <ellipse cx="32" cy="40" rx="20" ry="12" fill="#D4C2A6" stroke={S} strokeWidth="2.2" />
          <path d="M15 38 C14 23 23 18 32 18 C41 18 50 23 49 38 C49 43 41 46 32 46 C23 46 15 43 15 38 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="26" cy="24" rx="7" ry="3.2" fill="url(#ma-gloss)" transform="rotate(-12 26 24)" />
          <rect x="13" y="45" width="38" height="7.5" rx="3.7" fill="url(#ma-wood)" stroke={S} strokeWidth="2.1" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={22} cy={52} />
          <path d="M10 40 C9 21 20 15 32 15 C44 15 55 21 54 40 C54 46 44 49 32 49 C20 49 10 46 10 40 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" />
          <path d="M21 24 L26 33 M32 21 V32 M43 24 L38 33" stroke="#8C4B12" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="25" cy="21" rx="8" ry="3" fill="url(#ma-gloss)" transform="rotate(-14 25 21)" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={22} cy={50} />
          <path d="M10 41 C8 28 19 17 32 17 C45 17 56 28 54 41 C53 47 46 47 43 43 C41 36 37 32 32 32 C27 32 23 36 21 43 C18 47 11 47 10 41 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M22 20 L24 35 M32 17 V32 M42 20 L40 35" stroke="#8C4B12" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M15 32 C17 26 22 22 28 21" stroke="url(#ma-gloss)" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={21} cy={54} />
          <circle cx="32" cy="33" r="21.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" />
          <path d="M11.5 30.5 C11.5 17 22 12 32 12 C42 12 52.5 17 52.5 30.5 C52.5 35 49 38 46 36 C43 34 42 40 38 40 C34 40 33 36 30 38 C26 41 24 35 20 38 C16 40 11.5 36 11.5 30.5 Z" fill="url(#ma-honey)" stroke={S} strokeWidth="2.2" />
          <circle cx="32" cy="32.5" r="7" fill="#FFF7E2" stroke={S} strokeWidth="2.2" />
          <ellipse cx="22" cy="19" rx="7" ry="3" fill="url(#ma-gloss)" transform="rotate(-22 22 19)" />
          <rect x="20" y="21" width="5.5" height="2.6" rx="1.3" transform="rotate(25 20 21)" fill="#FFF3B0" />
          <rect x="36" y="19" width="5.5" height="2.6" rx="1.3" transform="rotate(-20 36 19)" fill="#FFFFFF" />
          <rect x="42" y="27" width="5.5" height="2.6" rx="1.3" transform="rotate(35 42 27)" fill="#A65514" />
          <rect x="16" y="30" width="5.5" height="2.6" rx="1.3" transform="rotate(-30 16 30)" fill="#FFF8D6" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={17} cy={55} />
          <path d="M15 33 L20.5 53.5 H43.5 L49 33 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <line x1="24" y1="34" x2="26" y2="52" stroke="#8C531E" strokeWidth="1.7" />
          <line x1="32" y1="34" x2="32" y2="52" stroke="#8C531E" strokeWidth="1.7" />
          <line x1="40" y1="34" x2="38" y2="52" stroke="#8C531E" strokeWidth="1.7" />
          <path d="M12.5 33 C10.5 25.5 17 21.5 22 23.5 C22 16 30 13 35 17 C40 15 47.5 19.5 46.5 25.5 C51.5 24.5 54.5 31 50.5 35 H13.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M19 26 Q32 32 45 26" stroke="#F59E0B" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.65" />
          <circle cx="32" cy="13.5" r="5.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="30" cy="11.5" rx="2" ry="1.4" fill="#FFFFFF" opacity="0.85" />
          <path d="M33 9 C36.5 5 41 5 42.5 7.5" stroke="#9E520E" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={23} cy={53} />
          <ellipse cx="32" cy="49" rx="23" ry="6" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <path d="M11 45 L46 25 L54 45 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M11 36 L47 22 L50 29 L11 42 Z" fill="url(#ma-honey)" stroke={S} strokeWidth="1.7" />
          <path d="M11 45 L11 31 L45 18 L50 27 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="34" cy="18.5" r="6" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="32" cy="16.5" rx="2.2" ry="1.4" fill="#FFFFFF" opacity="0.85" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={25} cy={55} />
          <ellipse cx="32" cy="52" rx="24.5" ry="5.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <rect x="10" y="34" width="44" height="17" rx="3.5" fill="url(#ma-honey)" stroke={S} strokeWidth="2.3" />
          <path d="M10 36 Q15.5 42 21 36 T32 36 T43 36 T54 36 V34 H10 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.6" />
          <rect x="16" y="21" width="32" height="14" rx="3.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" />
          <path d="M16 24 Q21.5 29 27 24 T38 24 T48 24 V21 H16 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.4" />
          <circle cx="21.5" cy="19.5" r="3.6" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <circle cx="42.5" cy="19.5" r="3.6" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <rect x="29.8" y="9" width="4.4" height="12" rx="1.2" fill="url(#ma-cream)" stroke={S} strokeWidth="1.7" />
          <path d="M32 2 C35.5 5.5 35.5 10 32 10 C28.5 10 28.5 5.5 32 2 Z" fill="url(#ma-gold)" stroke="#C2740A" strokeWidth="1.3" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={24} cy={51} />
          <g transform="rotate(-18 32 32)">
            <rect x="8.5" y="22" width="47" height="20" rx="10" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" />
            <path d="M10 31.5 C15 26 23 26 28 31.5 C33 26 41 26 46 31.5 C50 28 53 31 54 31.5" fill="none" stroke="url(#ma-cream)" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M10.5 27.5 C11.5 19.5 22 18.5 32 18.5 C42 18.5 52.5 19.5 53.5 27.5 C48 25 41 29.5 35 26.5 C28 24 22 29.5 10.5 27.5 Z" fill="url(#ma-honey)" stroke={S} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M17 22.5 H38" stroke="url(#ma-gloss)" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="24" cy="24" r="1.9" fill="#FFF3B0" />
            <circle cx="38" cy="23.5" r="1.9" fill="#FFFFFF" />
            <circle cx="46" cy="25" r="1.6" fill="#FFF3B0" />
          </g>
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={24} cy={54} />
          <ellipse cx="32" cy="51.5" rx="23.5" ry="5.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <rect x="11" y="42" width="42" height="7" rx="2" fill="url(#ma-crust)" stroke={S} strokeWidth="2.1" />
          <rect x="12.5" y="36.5" width="39" height="6" rx="1.6" fill="url(#ma-cream)" stroke={S} strokeWidth="1.7" />
          <rect x="11" y="30" width="42" height="7" rx="2" fill="url(#ma-honey)" stroke={S} strokeWidth="2.1" />
          <rect x="12.5" y="24.5" width="39" height="6" rx="1.6" fill="url(#ma-cream)" stroke={S} strokeWidth="1.7" />
          <rect x="11" y="17.5" width="42" height="7.5" rx="2.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" />
          <path d="M14 21 Q23 18 32 21 T50 21" stroke="#FFF7E2" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M18 17.5 L26 11 L32 15.5 L38 11 L46 17.5 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="32" cy="11.5" r="2.6" fill="#FFF6B3" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={21} cy={55} />
          <ellipse cx="32" cy="53" rx="20" ry="4.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
          <rect x="14" y="41.5" width="11.5" height="9.5" rx="4.5" fill="url(#ma-crust)" stroke={S} strokeWidth="1.8" />
          <rect x="26.2" y="41.5" width="11.5" height="9.5" rx="4.5" fill="url(#ma-honey)" stroke={S} strokeWidth="1.8" />
          <rect x="38.5" y="41.5" width="11.5" height="9.5" rx="4.5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.8" />
          <rect x="19.5" y="31.5" width="12" height="9.5" rx="4.5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" />
          <rect x="32.5" y="31.5" width="12" height="9.5" rx="4.5" fill="url(#ma-crust)" stroke={S} strokeWidth="1.9" />
          <rect x="24" y="21.5" width="16" height="9.5" rx="4.5" fill="url(#ma-honey)" stroke={S} strokeWidth="2" />
          <path d="M24.5 26 H39.5" stroke="#FFF7E2" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="14" r="6" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
          <ellipse cx="30" cy="12" rx="2.2" ry="1.3" fill="#FFFFFF" opacity="0.85" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={26} cy={56} />
          <ellipse cx="32" cy="53" rx="25.5" ry="5.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" />
          <rect x="9.5" y="38.5" width="45" height="14" rx="4" fill="url(#ma-honey)" stroke={S} strokeWidth="2.3" />
          <path d="M9.5 41 Q15 47 20.5 41 T32 41 T43.5 41 T54.5 41 V38.5 H9.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.5" />
          <rect x="15.5" y="26.5" width="33" height="12.5" rx="3.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" />
          <path d="M15.5 29 Q21 34 26.5 29 T37.5 29 T48.5 29 V26.5 H15.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.4" />
          <rect x="21.5" y="16.5" width="21" height="10.5" rx="3" fill="url(#ma-cream)" stroke={S} strokeWidth="2.1" />
          <path d="M23 16.5 L25 7.5 L32 12.5 L39 7.5 L41 16.5 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="25" cy="7.5" r="2.2" fill="#FFFFFF" stroke={S} strokeWidth="1.2" />
          <circle cx="32" cy="11.5" r="2.4" fill="#FFEC99" stroke={S} strokeWidth="1.2" />
          <circle cx="39" cy="7.5" r="2.2" fill="#FFFFFF" stroke={S} strokeWidth="1.2" />
          <circle cx="15" cy="48" r="2.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1" />
          <circle cx="32" cy="48" r="2.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1" />
          <circle cx="49" cy="48" r="2.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1" />
        </g>
      );
  }
}

function renderGarden(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={17} cy={54} />
          <path d="M17 13 H47 L50 52 H14 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M17 13 H47 L48 21 H16 Z" fill="url(#ma-green)" stroke={S} strokeWidth="1.9" />
          <ellipse cx="26" cy="36" rx="4.5" ry="6.5" transform="rotate(-25 26 36)" fill="url(#ma-wood)" stroke={S} strokeWidth="1.9" />
          <ellipse cx="38" cy="38" rx="4.5" ry="6.5" transform="rotate(20 38 38)" fill="url(#ma-wood)" stroke={S} strokeWidth="1.9" />
          <ellipse cx="32" cy="45" rx="4.2" ry="5.8" fill="url(#ma-crust)" stroke={S} strokeWidth="1.9" />
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={18} cy={53} />
          <ellipse cx="32" cy="49" rx="16" ry="6.2" fill="url(#ma-wood)" stroke={S} strokeWidth="2.2" />
          <path d="M32 48 V28" stroke="#22804B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M32 34 C18 32 13 19 20 16 C26.5 14 32 23 32 34 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 30 C44 29 51 17 45 13 C38.5 10 32 20 32 30 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="22" cy="21" rx="4.5" ry="1.8" fill="url(#ma-gloss)" transform="rotate(25 22 21)" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={14} cy={55} />
          <path d="M32 54 V30" stroke="#1E7341" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M32 44 C21 44 18 37 22 34.5 C25.5 33 31 39 32 44 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2" />
          <path d="M32 46 C43 46 46 39 42 36.5 C38.5 35 33 41 32 46 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2" />
          <path d="M32 12 C22 20 21 31 32 35 C43 31 42 20 32 12 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" />
          <circle cx="32" cy="24" r="4.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" />
          <ellipse cx="28" cy="20" rx="2.6" ry="4.6" fill="url(#ma-gloss)" transform="rotate(14 28 20)" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={15} cy={55} />
          <path d="M32 36 V54" stroke="#1E7341" strokeWidth="4" strokeLinecap="round" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse key={deg} cx="32" cy="17" rx="5" ry="9.2" fill="#E8FFF0" stroke={S} strokeWidth="1.9" transform={`rotate(${deg} 32 28)`} />
          ))}
          <circle cx="32" cy="28" r="7.8" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="29.5" cy="25.5" rx="2.8" ry="1.8" fill="#FFFFFF" opacity="0.7" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <path d="M32 34 V54" stroke="#1E7341" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M31 50 C18 46 14 34 21 29 C26.5 32.5 29 41 31 50 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.1" />
          <path d="M33 50 C46 46 50 34 43 29 C37.5 32.5 35 41 33 50 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.1" />
          <path d="M18.5 19.5 C17.5 32 22.5 36.5 32 36.5 C41.5 36.5 46.5 32 45.5 19.5 L38 25 L32 11 L26 25 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="32" cy="27" r="4" fill="url(#ma-gold)" />
          <ellipse cx="26" cy="23" rx="2.5" ry="5" fill="url(#ma-gloss)" transform="rotate(-12 26 23)" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <path d="M32 36 V55" stroke="#1E7341" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M32 50 C20 48 16 39 22 36 C27 38 30 43 32 50 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse key={deg} cx="32" cy="14.5" rx="4.4" ry="9.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" transform={`rotate(${deg} 32 28)`} />
          ))}
          <circle cx="32" cy="28" r="9.8" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="29" cy="24.5" rx="3.2" ry="1.8" fill="#FFFFFF" opacity="0.45" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <path d="M17 28 L32 54 L47 28 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M22.5 40 H41.5" stroke="url(#ma-emerald)" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="21.5" cy="24" r="7.5" fill="url(#ma-green)" stroke={S} strokeWidth="2.1" />
          <circle cx="42.5" cy="24" r="7.5" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.1" />
          <circle cx="32" cy="17.5" r="8.5" fill="#E8FFF0" stroke={S} strokeWidth="2.1" />
          <circle cx="32" cy="17.5" r="3.4" fill="url(#ma-gold)" />
          <circle cx="32" cy="29" r="6.2" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={17} cy={55} />
          <path d="M20 40 H44 L39.5 54 H24.5 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="18" y="37.5" width="28" height="5.5" rx="2.5" fill="url(#ma-green)" stroke={S} strokeWidth="2.1" />
          <path d="M32 37.5 C32 29 28 24 32 17" stroke="#1E7341" strokeWidth="3.5" fill="none" />
          <ellipse cx="21" cy="23" rx="8.5" ry="6.2" transform="rotate(-20 21 23)" fill="url(#ma-green)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="43" cy="23" rx="8.5" ry="6.2" transform="rotate(20 43 23)" fill="url(#ma-green)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="32" cy="13.5" rx="7" ry="8.5" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="26.5" cy="30" rx="5.8" ry="6.2" transform="rotate(15 26.5 30)" fill="#E8FFF0" stroke={S} strokeWidth="2" />
          <ellipse cx="37.5" cy="30" rx="5.8" ry="6.2" transform="rotate(-15 37.5 30)" fill="#E8FFF0" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="23" r="4.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={22} cy={55} />
          <circle cx="20" cy="36" r="11" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" />
          <circle cx="44" cy="36" r="11" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" />
          <circle cx="32" cy="25" r="13.5" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" />
          <circle cx="24" cy="40" r="9.5" fill="url(#ma-green)" stroke={S} strokeWidth="2" />
          <circle cx="40" cy="40" r="9.5" fill="url(#ma-green)" stroke={S} strokeWidth="2" />
          <rect x="13" y="45" width="38" height="8" rx="4" fill="url(#ma-wood)" stroke={S} strokeWidth="2.1" />
          <circle cx="21" cy="31" r="3.8" fill="#E8FFF0" stroke={S} strokeWidth="1.5" />
          <circle cx="34" cy="22" r="4.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <circle cx="43" cy="33" r="3.8" fill="#E8FFF0" stroke={S} strokeWidth="1.5" />
          <circle cx="30" cy="36" r="3.6" fill="url(#ma-gold)" stroke={S} strokeWidth="1.5" />
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={20} cy={55} />
          <path d="M16 42 H48 L43 54 H21 Z" fill="url(#ma-wood)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="14" y="39.5" width="36" height="5" rx="2.5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" />
          <path d="M32 41 C28 33 35 28 30 22 M31 32 C24 30 21 28 19 25 M32 29 C39 27 42 25 44 22" stroke="#6E4423" strokeWidth="4.6" strokeLinecap="round" fill="none" />
          <ellipse cx="18" cy="24" rx="9" ry="6" fill="url(#ma-green)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="45" cy="22" rx="9" ry="6" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="31" cy="16" rx="11.5" ry="7.2" fill="url(#ma-green)" stroke={S} strokeWidth="2.2" />
          <circle cx="31" cy="14" r="3.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={25} cy={55} />
          <rect x="11" y="25" width="6" height="28" rx="2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <rect x="47" y="25" width="6" height="28" rx="2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <path d="M9 50 H55" stroke="url(#ma-emerald)" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M7 26 C11 11 53 11 57 26 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M16 25 C16 14 48 14 48 25" fill="none" stroke="url(#ma-emerald)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="10" r="4.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <circle cx="20" cy="24" r="3.2" fill="#E8FFF0" stroke={S} strokeWidth="1.4" />
          <circle cx="32" cy="22" r="3.6" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" />
          <circle cx="44" cy="24" r="3.2" fill="#E8FFF0" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={25} cy={56} />
          <path d="M26 53 C27 42 25 36 22 29 M38 53 C37 42 39 36 42 29 M32 54 V27" stroke="#6E4423" strokeWidth="5.2" strokeLinecap="round" fill="none" />
          <circle cx="19" cy="24" r="10.5" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" />
          <circle cx="45" cy="24" r="10.5" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" />
          <circle cx="32" cy="16" r="12.5" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" />
          <circle cx="26" cy="26" r="8.5" fill="url(#ma-green)" stroke={S} strokeWidth="1.9" />
          <circle cx="38" cy="26" r="8.5" fill="url(#ma-green)" stroke={S} strokeWidth="1.9" />
          <circle cx="32" cy="15" r="4.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <circle cx="19" cy="22" r="2.8" fill="#FFF3B0" stroke={S} strokeWidth="1.2" />
          <circle cx="45" cy="22" r="2.8" fill="#FFF3B0" stroke={S} strokeWidth="1.2" />
          <ellipse cx="32" cy="53" rx="18" ry="4" fill="url(#ma-green)" stroke={S} strokeWidth="2" />
        </g>
      );
  }
}

function renderTools(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={18} cy={52} />
          <g transform="rotate(-38 32 31)">
            <rect x="27.5" y="16" width="9" height="30" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <path d="M27.5 45 L32 54.5 L36.5 45 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="20" y="10.5" width="24" height="7.5" rx="3.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <line x1="30" y1="20" x2="30" y2="42" stroke="url(#ma-gloss)" strokeWidth="2.6" />
          </g>
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={18} cy={52} />
          <g transform="rotate(-35 32 31)">
            <rect x="26.5" y="18" width="11" height="27" rx="2" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
            <path d="M25.5 24 L38.5 22 M25.5 30 L38.5 28 M25.5 36 L38.5 34 M25.5 42 L38.5 40" stroke={S} strokeWidth="1.9" strokeLinecap="round" opacity="0.65" />
            <path d="M26.5 44 L32 54.5 L37.5 44 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M19 11.5 H45 L40.5 20 H23.5 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={19} cy={53} />
          <g transform="rotate(-40 32 31)">
            <rect x="29" y="9" width="6" height="23" rx="2" fill="url(#ma-steel)" stroke={S} strokeWidth="2.1" />
            <rect x="25.5" y="30" width="13" height="5.5" rx="2" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" />
            <rect x="23" y="34.5" width="18" height="20.5" rx="6.5" fill="url(#ma-red)" stroke={S} strokeWidth="2.3" />
            <line x1="28.5" y1="39" x2="28.5" y2="51" stroke="url(#ma-gloss)" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={19} cy={53} />
          <g transform="rotate(-38 32 31)">
            <rect x="27.5" y="22.5" width="9" height="32" rx="4" fill="url(#ma-red)" stroke={S} strokeWidth="2.3" />
            <rect x="27.5" y="42" width="9" height="12.5" rx="4" fill="url(#ma-slate)" stroke={S} strokeWidth="1.8" opacity="0.7" />
            <path d="M15 13 H43 C47 13 49 17 49 21.5 L42.5 19.5 L40.5 24 H15 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="12" y="12" width="7.5" height="13" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.1" />
            <line x1="21" y1="16" x2="38" y2="16" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
          </g>
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={19} cy={53} />
          <g transform="rotate(-40 32 31)">
            <rect x="26.5" y="20" width="11" height="23" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <rect x="27.5" y="27" width="9" height="10" rx="1.5" fill="url(#ma-red)" stroke={S} strokeWidth="1.4" />
            <path d="M21 14 C21 7.5 43 7.5 43 14 C43 20.5 37.5 24.5 32 24.5 C26.5 24.5 21 20.5 21 14 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <rect x="28.5" y="6.5" width="7" height="9.5" fill="#FFE0E2" />
            <circle cx="32" cy="48" r="8.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <circle cx="32" cy="48" r="3.6" fill="#FFE0E2" stroke={S} strokeWidth="1.8" />
          </g>
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={22} cy={52} />
          <path d="M12 24 L55 13 L55 27 L49.5 25 L46.5 30.5 L41 27 L38 33 L33 30 L30 35.5 L25 32 L22 37.5 L12 37.5 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M8 21.5 H21 C24.5 21.5 26.5 25 25.5 29 L22 45.5 C21 49.5 18 50.5 14 49.5 L9 48 C6 47 6 44 7 40 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="11" y="29.5" width="7" height="12.5" rx="3.2" fill="#FFE0E2" stroke={S} strokeWidth="2" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={20} cy={55} />
          <path d="M46 25 H57.5" stroke="url(#ma-steel)" strokeWidth="4" strokeLinecap="round" />
          <rect x="38" y="19.5" width="9.5" height="11" rx="2.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="9" y="15.5" width="30" height="19" rx="6.5" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" />
          <path d="M16.5 34.5 H28 L25 49.5 H14.5 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="10.5" y="48" width="18.5" height="7.5" rx="2.8" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          <circle cx="29" cy="25" r="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <path d="M14 20 H26" stroke="url(#ma-gloss)" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={23} cy={55} />
          <rect x="9" y="16" width="46" height="36.5" rx="5.5" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" />
          <rect x="13.5" y="20.5" width="37" height="27.5" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="1.8" opacity="0.22" />
          <path d="M22 16 V10.5 H42 V16" fill="none" stroke="url(#ma-brass)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M22 40 L40 23" stroke="url(#ma-steel)" strokeWidth="5" strokeLinecap="round" />
          <path d="M23 24 L41 41" stroke="url(#ma-gold)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="32" cy="32" r="5.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <path d="M14 19 H35" stroke="url(#ma-gloss)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={24} cy={54} />
          <circle cx="44" cy="26" r="11.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.3" />
          <circle cx="44" cy="26" r="4.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <rect x="8.5" y="26" width="31" height="16" rx="6" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" />
          <path d="M14 42 L10 52 H21 L24 42 Z" fill="url(#ma-slate)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <path d="M35 19 C40 13 48 13 53 18" fill="none" stroke="url(#ma-slate)" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="14" y1="30" x2="30" y2="30" stroke="url(#ma-gloss)" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={23} cy={55} />
          <circle cx="32" cy="31" r="20" fill="url(#ma-steel)" stroke={S} strokeWidth="2.4" strokeDasharray="7 3" />
          <circle cx="32" cy="31" r="15.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
          <path d="M18 32 H46" stroke="url(#ma-red)" strokeWidth="7" strokeLinecap="round" />
          <path d="M14 16 C22 10 42 10 50 16 V27 H14 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="32" cy="31" r="5" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
          <rect x="15" y="45" width="34" height="7" rx="3" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={26} cy={55} />
          <rect x="10" y="29" width="8" height="24" rx="2" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="46" y="29" width="8" height="24" rx="2" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="13" y="44" width="38" height="6" rx="2" fill="url(#ma-red)" stroke={S} strokeWidth="1.9" />
          <rect x="6" y="23" width="52" height="9" rx="3" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" />
          <rect x="16" y="13" width="16" height="10" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.1" />
          <rect x="38" y="16" width="12" height="7" rx="2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <circle cx="24" cy="18" r="2.2" fill="url(#ma-slate)" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={26} cy={56} />
          <path d="M22 15 V9.5 C22 7 42 7 42 9.5 V15" fill="none" stroke="url(#ma-gold)" strokeWidth="4.8" strokeLinecap="round" />
          <rect x="7.5" y="15" width="49" height="39" rx="6" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" />
          <rect x="12" y="20" width="40" height="29" rx="3.5" fill="url(#ma-red)" stroke={S} strokeWidth="2" />
          <rect x="19" y="14" width="6" height="8" rx="1.8" fill="url(#ma-steel)" stroke={S} strokeWidth="1.7" />
          <rect x="39" y="14" width="6" height="8" rx="1.8" fill="url(#ma-steel)" stroke={S} strokeWidth="1.7" />
          <path d="M22 42 L41 25" stroke="url(#ma-steel)" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M23 25 L41 42" stroke="url(#ma-gold)" strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="32" cy="33.5" r="6" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
          <path d="M13 24 H33" stroke="url(#ma-gloss)" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
  }
}

function renderCoffee(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={15} cy={52} />
          <g transform="rotate(-25 32 32)">
            <ellipse cx="32" cy="32" rx="14.5" ry="19.5" fill="url(#ma-coffee)" stroke={S} strokeWidth="2.4" />
            <path d="M32 13 C26.5 24 37.5 40 32 51" stroke="#2D1609" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <ellipse cx="24" cy="24" rx="4" ry="8" fill="url(#ma-gloss)" transform="rotate(6 24 24)" opacity="0.4" />
          </g>
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={20} cy={52} />
          <ellipse cx="32" cy="48" rx="19.5" ry="5.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <path d="M44 31 C50.5 31 50.5 42 43 42" fill="none" stroke="url(#ma-cream)" strokeWidth="4.5" />
          <path d="M17.5 24.5 H46.5 L42.5 46.5 H21.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <ellipse cx="32" cy="24.5" rx="14.5" ry="4.2" fill="url(#ma-coffee)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={22} cy={53} />
          <ellipse cx="32" cy="50" rx="21.5" ry="5.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <path d="M45 29.5 C52.5 29.5 52.5 42 44 43" fill="none" stroke="url(#ma-crust)" strokeWidth="4.5" />
          <path d="M14.5 23.5 H49.5 C49.5 41.5 42 48.5 32 48.5 C22 48.5 14.5 41.5 14.5 23.5 Z" fill="url(#ma-coffee)" stroke={S} strokeWidth="2.3" />
          <ellipse cx="32" cy="23.5" rx="17.5" ry="5.8" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="23.5" r="3.4" fill="#965632" opacity="0.8" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={21} cy={53} />
          <path d="M46 28 C53.5 28 53.5 41 45 42" fill="none" stroke="url(#ma-coffee)" strokeWidth="4.8" />
          <path d="M13.5 21.5 H50.5 C50.5 42 43 50.5 32 50.5 C21 50.5 13.5 42 13.5 21.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <path d="M15 34 H49 L46 43 H18 Z" fill="url(#ma-crust)" opacity="0.85" />
          <ellipse cx="32" cy="21.5" rx="18.5" ry="6.8" fill="url(#ma-coffee)" stroke={S} strokeWidth="2" />
          <path d="M32 25 C26.5 22 26.5 17.5 30 17.5 C31.5 17.5 32 19 32 19 C32 19 32.5 17.5 34 17.5 C37.5 17.5 37.5 22 32 25 Z" fill="#FFFFFF" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={17} cy={54} />
          <line x1="37" y1="7" x2="32" y2="28" stroke="#633219" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M17.5 22 H46.5 L42.5 52.5 H21.5 Z" fill="url(#ma-coffee)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="32" cy="22" rx="14.5" ry="4.6" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <circle cx="23.5" cy="18.5" r="5.5" fill="url(#ma-copper)" stroke={S} strokeWidth="1.9" />
          <line x1="25" y1="29" x2="27" y2="47" stroke="url(#ma-gloss)" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={17} cy={54} />
          <line x1="38.5" y1="7.5" x2="33" y2="30" stroke="#4E2610" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M17.5 19.5 H46.5 L43 52.5 H21 Z" fill="url(#ma-copper)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="32" cy="19.5" rx="14.5" ry="4.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <circle cx="44.5" cy="19" r="8" fill="url(#ma-crust)" stroke={S} strokeWidth="2.1" />
          <circle cx="44.5" cy="19" r="4.8" fill="#FFF3DC" />
          <rect x="24" y="30" width="7.5" height="7.5" rx="2" transform="rotate(15 24 30)" fill="#FFF5E6" opacity="0.78" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={20} cy={54} />
          <path d="M46 31 C53.5 31 53.5 43.5 44 43.5" fill="none" stroke="url(#ma-coffee)" strokeWidth="4.8" />
          <rect x="13.5" y="25" width="35" height="27.5" rx="5.5" fill="url(#ma-copper)" stroke={S} strokeWidth="2.4" />
          <path d="M14.5 25 C14.5 14 24 11 32 11 C40 11 49.5 14 49.5 25 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.2" />
          <rect x="23" y="18" width="7.5" height="6.5" rx="2" fill="#FFF8EE" stroke="#965632" strokeWidth="1.5" />
          <rect x="33" y="17" width="7.5" height="6.5" rx="2" fill="#FFF8EE" stroke="#965632" strokeWidth="1.5" />
          <path d="M18 32 H25" stroke="url(#ma-gloss)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <ellipse cx="32" cy="52" rx="13.5" ry="3.8" fill="url(#ma-crust)" stroke={S} strokeWidth="2" />
          <line x1="32" y1="36" x2="32" y2="51.5" stroke="url(#ma-brass)" strokeWidth="4.8" />
          <path d="M12.5 17.5 H51.5 L32 39.5 Z" fill="url(#ma-coffee)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M16 17.5 H48 L41 24 H23 Z" fill="url(#ma-cream)" opacity="0.88" />
          <line x1="37.5" y1="9" x2="32" y2="23" stroke="#633219" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="18" r="3.6" fill="#4E2610" stroke="#F5E1CE" strokeWidth="1" />
          <circle cx="32" cy="16.5" r="3.6" fill="#4E2610" stroke="#F5E1CE" strokeWidth="1" />
          <circle cx="40" cy="18" r="3.6" fill="#4E2610" stroke="#F5E1CE" strokeWidth="1" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <line x1="37" y1="5" x2="32" y2="26" stroke="#633219" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 19 H46 L42.5 53 H21.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M20.5 34 H43.5 L41.5 51.5 H22.5 Z" fill="url(#ma-coffee)" />
          <rect x="24" y="25" width="7.5" height="7" rx="1.8" transform="rotate(14 24 25)" fill="#FFFFFF" stroke="#965632" strokeWidth="1.2" opacity="0.9" />
          <rect x="33.5" y="27" width="7" height="6.8" rx="1.8" transform="rotate(-12 33.5 27)" fill="#FFFFFF" stroke="#965632" strokeWidth="1.2" opacity="0.9" />
          <ellipse cx="32" cy="19" rx="14" ry="4" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={25} cy={55} />
          <ellipse cx="32" cy="52" rx="25" ry="4.8" fill="url(#ma-brass)" stroke={S} strokeWidth="2.1" />
          <path d="M40 24 C49 24 49 38 40 39" fill="none" stroke="url(#ma-copper)" strokeWidth="4.2" />
          <path d="M14 22 H40 L37 47 H17 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M14 29 L7 22 L15 24" fill="url(#ma-cream)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="27" cy="22" rx="13" ry="4.5" fill="url(#ma-coffee)" stroke={S} strokeWidth="2" />
          <circle cx="27" cy="15.5" r="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <rect x="39" y="34" width="14" height="14" rx="4" fill="url(#ma-cream)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="46" cy="34" rx="7" ry="2.6" fill="url(#ma-coffee)" stroke={S} strokeWidth="1.6" />
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={19} cy={55} />
          <path d="M43 24 C53 24 53 45 43 45" fill="none" stroke="url(#ma-coffee)" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="17" y="16" width="26" height="36" rx="4" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" />
          <rect x="19" y="30" width="22" height="20" rx="2" fill="url(#ma-coffee)" />
          <rect x="15" y="15" width="30" height="6" rx="2.5" fill="url(#ma-copper)" stroke={S} strokeWidth="2" />
          <rect x="15" y="47" width="30" height="6" rx="2.5" fill="url(#ma-copper)" stroke={S} strokeWidth="2" />
          <line x1="30" y1="7.5" x2="30" y2="30" stroke="url(#ma-brass)" strokeWidth="3.6" />
          <circle cx="30" cy="7.5" r="3.6" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={25} cy={56} />
          <rect x="10" y="12" width="44" height="41" rx="6" fill="url(#ma-copper)" stroke={S} strokeWidth="2.5" />
          <rect x="15" y="17" width="34" height="12" rx="3" fill="url(#ma-brass)" stroke={S} strokeWidth="2" />
          <circle cx="24" cy="23" r="3.6" fill="url(#ma-cream)" stroke={S} strokeWidth="1.6" />
          <circle cx="40" cy="23" r="3.6" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <rect x="17" y="32" width="30" height="16" rx="3" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="27" y="31" width="10" height="6" rx="1.5" fill="url(#ma-steel)" stroke={S} strokeWidth="1.5" />
          <path d="M25 39 H39 L37 48 H27 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" strokeLinejoin="round" />
          <ellipse cx="32" cy="39" rx="7" ry="2.2" fill="url(#ma-coffee)" />
          <rect x="7" y="50" width="50" height="5.5" rx="2.5" fill="url(#ma-coffee)" stroke={S} strokeWidth="2" />
        </g>
      );
  }
}

function renderFootball(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={21} cy={55} />
          <path d="M17 13 H30 V41 L37 47 C39 49 38 53.5 34 53.5 H19.5 C15.5 53.5 14.5 49 15.5 45 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="17" y="17.5" width="13" height="5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.5" />
          <rect x="17" y="24.5" width="13" height="4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" />
          <path d="M32.5 16.5 H45.5 V44 L51.5 49 C53.5 51 52.5 54.5 48.5 54.5 H36.5 C33.5 54.5 32.5 51.5 32.5 48.5 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="32.5" y="20.5" width="13" height="5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.5" />
          <rect x="32.5" y="27.5" width="13" height="4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={16} cy={53} />
          <path d="M21 13 C26.5 10 37.5 10 43 13 L41 46.5 C37.5 51.5 26.5 51.5 23 46.5 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M25 17 H39 L37 43 C34 46 30 46 27 43 Z" fill="url(#ma-gloss)" opacity="0.6" />
          <rect x="17.5" y="22.5" width="29" height="4.8" rx="2.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <rect x="18.5" y="36" width="27" height="4.8" rx="2.4" fill="url(#ma-slate)" stroke={S} strokeWidth="1.8" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={24} cy={54} />
          <path d="M11 23 L25 21 L33 34 L51 38 C55 39 55.5 46.5 51.5 48.5 H11 C8 48.5 8 43 9.5 38 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M22.5 31.5 L36.5 42" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M17.5 35 L29 44" stroke="#FFE96A" strokeWidth="3" strokeLinecap="round" />
          <rect x="9" y="45" width="46" height="5.2" rx="2.2" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="13" y="50" width="4.5" height="4" rx="1" fill="url(#ma-steel)" stroke={S} strokeWidth="1.4" />
          <rect x="26" y="50" width="4.5" height="4" rx="1" fill="url(#ma-steel)" stroke={S} strokeWidth="1.4" />
          <rect x="42" y="50" width="4.5" height="4" rx="1" fill="url(#ma-steel)" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={20} cy={54} />
          <path d="M22 13 L9 21.5 L14.5 32.5 L20.5 28 V52.5 H43.5 V28 L49.5 32.5 L55 21.5 L42 13 L36 17.5 C34 21 30 21 28 17.5 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M28 17.5 C30 22 34 22 36 17.5" fill="none" stroke="url(#ma-gold)" strokeWidth="3.2" />
          <path d="M20.5 28 L14.5 32.5 M43.5 28 L49.5 32.5" stroke="url(#ma-gold)" strokeWidth="2.8" />
          <text x="32" y="42.5" textAnchor="middle" fontSize="19" fontWeight="800" fill="#FFFFFF" fontFamily="Rubik, sans-serif">
            10
          </text>
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={20} cy={53} />
          <circle cx="29" cy="36" r="15.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.4" />
          <path d="M31 20.5 H54.5 V29 L41 33.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="28" cy="37" r="7.2" fill="#6D7C8E" stroke={S} strokeWidth="2" />
          <circle cx="13.5" cy="36" r="4.2" fill="none" stroke="url(#ma-steel)" strokeWidth="2.8" />
          <path d="M21 27 C24.5 24 31.5 24 35 27" stroke="url(#ma-gloss)" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={22} cy={55} />
          <circle cx="32" cy="31.5" r="22" fill="url(#ma-cream)" stroke={S} strokeWidth="2.5" />
          <polygon points="32,20.5 42,27.5 38,39.5 26,39.5 22,27.5" fill="url(#ma-slate)" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M32 20.5 V9.5 M42 27.5 L52 23.5 M38 39.5 L45 48.5 M26 39.5 L19 48.5 M22 27.5 L12 23.5" stroke="#2A343E" strokeWidth="2.4" />
          <path d="M24 11.5 L32 9.5 L40 11.5 L36 16 H28 Z" fill="url(#ma-slate)" />
          <ellipse cx="23" cy="18" rx="6" ry="2.8" fill="url(#ma-gloss)" transform="rotate(-32 23 18)" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={25} cy={55} />
          <rect x="8.5" y="15.5" width="47" height="34" rx="2.5" fill="#E3F5EB" stroke={S} strokeWidth="2" />
          <path d="M16.5 15.5 V49.5 M24.5 15.5 V49.5 M32.5 15.5 V49.5 M40.5 15.5 V49.5 M48.5 15.5 V49.5 M8.5 24.5 H55.5 M8.5 33.5 H55.5 M8.5 42.5 H55.5" stroke="#9EB0BA" strokeWidth="1.5" />
          <path d="M8.5 49.5 V15.5 H55.5 V49.5" fill="none" stroke="#FFFFFF" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 49.5 V15.5 H55.5 V49.5" fill="none" stroke={S} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="6" y="48" width="52" height="7" rx="3.2" fill="url(#ma-green)" stroke={S} strokeWidth="2" />
          <circle cx="38" cy="36" r="6.2" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" />
          <polygon points="38,32 41,35 39.8,38.5 36.2,38.5 35,35" fill="#2A343E" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={20} cy={56} />
          <path d="M17 15.5 C7 15.5 7 30 20 31.5" fill="none" stroke="url(#ma-gold)" strokeWidth="5" strokeLinecap="round" />
          <path d="M47 15.5 C57 15.5 57 30 44 31.5" fill="none" stroke="url(#ma-gold)" strokeWidth="5" strokeLinecap="round" />
          <path d="M17.5 11.5 H46.5 L42.5 32 C41.5 38.5 37.5 41.5 32 41.5 C26.5 41.5 22.5 38.5 21.5 32 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="29" y="40.5" width="6" height="8" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
          <rect x="19" y="48" width="26" height="7.5" rx="2.5" fill="url(#ma-wood)" stroke={S} strokeWidth="2.2" />
          <path d="M22.5 17 L24 30" stroke="url(#ma-gloss)" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="32,18.5 34.2,23.5 39.5,23.5 35.2,26.8 36.8,32 32,28.8 27.2,32 28.8,26.8 24.5,23.5 29.8,23.5" fill="#FFFFFF" opacity="0.92" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={24} cy={55} />
          <path d="M12 29 C10 17 17 11 23 15 L27 25 L31 32 V50 H14 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M52 29 C54 17 47 11 41 15 L37 25 L33 32 V50 H50 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="13" y="44" width="19" height="8" rx="3" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="32" y="44" width="19" height="8" rx="3" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="17" y="25" width="9" height="14" rx="4" fill="url(#ma-cream)" opacity="0.82" />
          <rect x="38" y="25" width="9" height="14" rx="4" fill="url(#ma-cream)" opacity="0.82" />
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={22} cy={53} />
          <ellipse cx="32" cy="34" rx="23" ry="12" fill="url(#ma-green)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="31" rx="16.5" ry="7.2" fill="#E6F5EC" stroke={S} strokeWidth="2" />
          <rect x="10" y="32" width="44" height="7" rx="3" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <text x="32" y="29" textAnchor="middle" fontSize="16" fontWeight="900" fill="url(#ma-emerald)" stroke={S} strokeWidth="0.9" fontFamily="Rubik, sans-serif">
            C
          </text>
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={24} cy={55} />
          <path d="M10 22 L25 20 L34 34 L52 38 C56 39 56 47 52 49 H10 C7 49 7 43 8.5 38 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M22 30 L37 42" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M17 35 L29 44" stroke="url(#ma-emerald)" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="8" y="46" width="47" height="6" rx="2.5" fill="url(#ma-wood)" stroke={S} strokeWidth="2.1" />
          <circle cx="14" cy="52" r="2.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
          <circle cx="29" cy="52" r="2.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
          <circle cx="46" cy="52" r="2.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={22} cy={56} />
          <path d="M16 14 C5 14 5 31 20 33" fill="none" stroke="url(#ma-gold)" strokeWidth="5.4" strokeLinecap="round" />
          <path d="M48 14 C59 14 59 31 44 33" fill="none" stroke="url(#ma-gold)" strokeWidth="5.4" strokeLinecap="round" />
          <path d="M16.5 11 H47.5 L43.5 33 C42 40 37.5 43 32 43 C26.5 43 22 40 20.5 33 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="27.5" y="41.5" width="9" height="8" fill="url(#ma-emerald)" stroke={S} strokeWidth="2" />
          <rect x="16" y="48.5" width="32" height="7.5" rx="3" fill="url(#ma-green)" stroke={S} strokeWidth="2.2" />
          <circle cx="32" cy="24" r="7.5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" />
          <polygon points="32,19 35.5,22 34.2,26.5 29.8,26.5 28.5,22" fill="url(#ma-slate)" />
          <path d="M21 15 L23 28" stroke="url(#ma-gloss)" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
  }
}

function renderTech(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={18} cy={53} />
          <g transform="rotate(-35 32 32)">
            <rect x="23.5" y="9.5" width="17" height="14.5" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <rect x="27" y="13.5" width="3.5" height="4.2" rx="0.7" fill="#3A4754" />
            <rect x="33.5" y="13.5" width="3.5" height="4.2" rx="0.7" fill="#3A4754" />
            <rect x="20.5" y="23" width="23" height="30.5" rx="5.5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.4" />
            <line x1="26.5" y1="29" x2="26.5" y2="46" stroke="url(#ma-gloss)" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="48.5" r="2.2" fill="#FFFFFF" />
          </g>
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={16} cy={54} />
          <path d="M32 13 C32 7.5 39 7.5 40 11" fill="none" stroke="#4E5C6B" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="18.5" y="13.5" width="27" height="39" rx="13.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <line x1="18.5" y1="29" x2="45.5" y2="29" stroke={S} strokeWidth="2" />
          <line x1="32" y1="13.5" x2="32" y2="29" stroke={S} strokeWidth="2" />
          <rect x="29.8" y="17.5" width="4.4" height="8.5" rx="2.2" fill="url(#ma-ice)" stroke={S} strokeWidth="1.4" />
          <ellipse cx="25" cy="40" rx="2.6" ry="6" fill="url(#ma-gloss)" opacity="0.45" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={25} cy={51} />
          <rect x="7.5" y="19" width="49" height="28" rx="5.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.4" />
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <rect key={`r1-${c}`} x={12.5 + c * 6.6} y={24.5} width="5" height="5" rx="1.2" fill="url(#ma-cream)" stroke="#6D7C8E" strokeWidth="1.2" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <rect key={`r2-${c}`} x={12.5 + c * 6.6} y={32} width="5" height="5" rx="1.2" fill="url(#ma-cream)" stroke="#6D7C8E" strokeWidth="1.2" />
          ))}
          <rect x="12.5" y="39.5" width="7.2" height="4.8" rx="1.2" fill="url(#ma-blue)" stroke={S} strokeWidth="1.2" />
          <rect x="21.5" y="39.5" width="21" height="4.8" rx="1.2" fill="url(#ma-cream)" stroke="#6D7C8E" strokeWidth="1.2" />
          <rect x="44.5" y="39.5" width="7.2" height="4.8" rx="1.2" fill="url(#ma-ice)" stroke={S} strokeWidth="1.2" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={22} cy={53} />
          <path d="M13.5 35 V27.5 C13.5 15.5 22 9.5 32 9.5 C42 9.5 50.5 15.5 50.5 27.5 V35" fill="none" stroke="url(#ma-slate)" strokeWidth="6.2" strokeLinecap="round" />
          <path d="M18 21.5 C23 13 41 13 46 21.5" fill="none" stroke="url(#ma-blue)" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="8.5" y="31" width="11.5" height="20.5" rx="5.5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.3" />
          <rect x="44" y="31" width="11.5" height="20.5" rx="5.5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.3" />
          <line x1="12" y1="35" x2="12" y2="45" stroke="url(#ma-gloss)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="47.5" y1="35" x2="47.5" y2="45" stroke="url(#ma-gloss)" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={22} cy={55} />
          <rect x="28" y="42" width="8" height="8.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2" />
          <rect x="18.5" y="49" width="27" height="5.5" rx="2.7" fill="url(#ma-steel)" stroke={S} strokeWidth="2" />
          <rect x="7.5" y="12.5" width="49" height="31.5" rx="4.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <rect x="11.5" y="16.5" width="41" height="23.5" rx="2.2" fill="url(#ma-ice)" />
          <path d="M15.5 36.5 L26 24 L34 31 L42 22 L49 36.5 Z" fill="url(#ma-blue)" opacity="0.55" />
          <path d="M14 19 L30 19 L14 33 Z" fill="url(#ma-gloss)" opacity="0.4" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={18} cy={56} />
          <rect x="13.5" y="8.5" width="37" height="47" rx="5.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <rect x="17.5" y="13.5" width="29" height="34.5" rx="2.2" fill="url(#ma-ice)" />
          <rect x="20.5" y="17.5" width="10" height="10" rx="2.5" fill="url(#ma-blue)" stroke={S} strokeWidth="1.2" />
          <rect x="33.5" y="17.5" width="10" height="10" rx="2.5" fill="url(#ma-screen)" stroke={S} strokeWidth="1.2" />
          <rect x="20.5" y="30.5" width="10" height="10" rx="2.5" fill="url(#ma-steel)" stroke={S} strokeWidth="1.2" />
          <rect x="33.5" y="30.5" width="10" height="10" rx="2.5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.2" />
          <circle cx="32" cy="51.8" r="2" fill="#DCE3EB" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={26} cy={53} />
          <rect x="11.5" y="13.5" width="41" height="26.5" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          <rect x="15.5" y="17.5" width="33" height="18.5" rx="1.8" fill="url(#ma-ice)" />
          <path d="M18.5 31 L27 23.5 L34.5 29 L44 21" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M5.5 40 H58.5 L53 50.5 H11 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="26" y="43" width="12" height="3.8" rx="1.2" fill="#7D8C9E" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={27} cy={56} />
          <rect x="40" y="12.5" width="17.5" height="40" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          <circle cx="48.8" cy="24" r="5.2" fill="url(#ma-ice)" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="48.8" cy="39" r="5.2" fill="url(#ma-blue)" stroke="#FFFFFF" strokeWidth="1.3" />
          <rect x="5.5" y="15.5" width="32.5" height="24.5" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          <rect x="8.5" y="18.5" width="26.5" height="18.5" rx="1.8" fill="#1D2D44" />
          <path d="M11.5 31.5 L18 24 L24 29 L31.5 21.5" stroke="#5CE1E6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="18.5" y="40" width="6.5" height="5.5" fill="url(#ma-steel)" />
          <rect x="11.5" y="45" width="20.5" height="4" rx="1.6" fill="url(#ma-steel)" stroke={S} strokeWidth="1.6" />
          <rect x="6.5" y="50" width="30" height="5.5" rx="1.8" fill="url(#ma-cream)" stroke={S} strokeWidth="1.7" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={18} cy={55} />
          <rect x="23" y="6.5" width="18" height="49" rx="5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.2" />
          <rect x="16" y="16" width="32" height="30" rx="9" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <rect x="20" y="20" width="24" height="22" rx="6" fill="url(#ma-ice)" />
          <line x1="32" y1="31" x2="32" y2="23" stroke="#1D2D44" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="32" y1="31" x2="38" y2="33" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="48" y="27" width="4.5" height="8" rx="2" fill="url(#ma-steel)" stroke={S} strokeWidth="1.6" />
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={24} cy={54} />
          <ellipse cx="14" cy="18" rx="9.5" ry="3.2" fill="url(#ma-ice)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="50" cy="18" rx="9.5" ry="3.2" fill="url(#ma-ice)" stroke={S} strokeWidth="1.8" />
          <line x1="14" y1="20" x2="26" y2="30" stroke="url(#ma-steel)" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="50" y1="20" x2="38" y2="30" stroke="url(#ma-steel)" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="21" y="27" width="22" height="14" rx="6" fill="url(#ma-blue)" stroke={S} strokeWidth="2.3" />
          <circle cx="32" cy="34" r="5" fill="url(#ma-slate)" stroke={S} strokeWidth="1.8" />
          <circle cx="32" cy="34" r="2.3" fill="url(#ma-screen)" />
          <path d="M22 41 L18 49 H46 L42 41" fill="none" stroke="url(#ma-slate)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={24} cy={53} />
          <path d="M12 24 C12 10 52 10 52 24" fill="none" stroke="url(#ma-slate)" strokeWidth="5.2" strokeLinecap="round" />
          <rect x="8" y="23" width="48" height="22" rx="10" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <rect x="12" y="27" width="40" height="14" rx="7" fill="url(#ma-blue)" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M16 34 C22 29 30 39 38 30 C43 27 46 31 48 34" fill="none" stroke="url(#ma-screen)" strokeWidth="3" strokeLinecap="round" />
          <path d="M26 45 C29 39 35 39 38 45" fill="url(#ma-cream)" stroke={S} strokeWidth="1.8" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={24} cy={56} />
          <rect x="11" y="9" width="42" height="46" rx="5.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.5" />
          {[16, 28, 40].map((y) => (
            <g key={y}>
              <rect x="15.5" y={y} width="33" height="9" rx="2.5" fill="url(#ma-blue)" stroke={S} strokeWidth="1.6" />
              <circle cx="21" cy={y + 4.5} r="2.2" fill="url(#ma-screen)" />
              <circle cx="28" cy={y + 4.5} r="2.2" fill="#FFFFFF" />
              <rect x="34" y={y + 3} width="11" height="3" rx="1.2" fill="url(#ma-ice)" />
            </g>
          ))}
          <circle cx="32" cy="12" r="2.2" fill="url(#ma-ice)" />
        </g>
      );
  }
}

function renderDolls(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <path d="M44 45 C52.5 49 54.5 39 50 34" fill="none" stroke="#E06C94" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="31" cy="34" r="18.5" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" />
          <path d="M15.5 26 C26 24 38 30 46.5 43 M15 36 C25 32 39 27 46.5 21 M22 49 C26 36 33 25 39 17" stroke="#A83A63" strokeWidth="2" fill="none" strokeLinecap="round" />
          <line x1="12" y1="15" x2="36" y2="39" stroke="url(#ma-wood)" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="12" cy="15" r="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={17} cy={55} />
          <path d="M23 30 L12.5 38.5 M41 30 L51.5 38.5" stroke="#F7D5B5" strokeWidth="6.2" strokeLinecap="round" />
          <path d="M25.5 45 L23.5 54.5 M38.5 45 L40.5 54.5" stroke="url(#ma-pink)" strokeWidth="5.8" strokeLinecap="round" />
          <path d="M19.5 29 H44.5 L48.5 48.5 H15.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="32" cy="20" r="10.8" fill="#FCE0C4" stroke={S} strokeWidth="2.2" />
          <circle cx="19.5" cy="17" r="4.2" fill="url(#ma-wood)" stroke={S} strokeWidth="1.8" />
          <circle cx="44.5" cy="17" r="4.2" fill="url(#ma-wood)" stroke={S} strokeWidth="1.8" />
          <path d="M22 15 C27 8.5 37 8.5 42 15" fill="url(#ma-wood)" stroke={S} strokeWidth="1.8" />
          <circle cx="28.5" cy="20" r="1.5" fill={S} />
          <circle cx="35.5" cy="20" r="1.5" fill={S} />
          <path d="M29 24 Q32 27 35 24" stroke="#B9416B" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <ellipse cx="24.5" cy="15.5" rx="4.8" ry="11.5" transform="rotate(-12 24.5 15.5)" fill="url(#ma-cream)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="39.5" cy="15.5" rx="4.8" ry="11.5" transform="rotate(12 39.5 15.5)" fill="url(#ma-cream)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="24.5" cy="15.5" rx="2.2" ry="7" transform="rotate(-12 24.5 15.5)" fill="#F5A8BC" />
          <ellipse cx="39.5" cy="15.5" rx="2.2" ry="7" transform="rotate(12 39.5 15.5)" fill="#F5A8BC" />
          <ellipse cx="32" cy="43.5" rx="12.5" ry="11.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" />
          <circle cx="32" cy="29" r="11.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" />
          <circle cx="27.8" cy="28" r="1.7" fill={S} />
          <circle cx="36.2" cy="28" r="1.7" fill={S} />
          <polygon points="30,31 34,31 32,34.2" fill="url(#ma-pink)" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={19} cy={55} />
          <path d="M18.5 30 H45.5 L50.5 52.5 H13.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="32" cy="20" r="11.2" fill="#FCE0C4" stroke={S} strokeWidth="2.2" />
          <path d="M21 19 C22 9.5 42 9.5 43 19 C38 14 26 14 21 19 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="1.9" />
          <path d="M32 10 L24 4.5 L25.5 13 Z M32 10 L40 4.5 L38.5 13 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="32" cy="10" r="2.7" fill="#FFB8CE" stroke={S} strokeWidth="1.5" />
          <circle cx="28" cy="20" r="1.5" fill={S} />
          <circle cx="36" cy="20" r="1.5" fill={S} />
          <path d="M29 24 Q32 26.8 35 24" stroke="#D94B5A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={22} cy={55} />
          <path d="M15.5 31.5 H48.5 L54.5 54 H9.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M23.5 31.5 L32 41 L40.5 31.5" fill="#FFFFFF" opacity="0.65" />
          <circle cx="32" cy="21.5" r="10.8" fill="#FCE0C4" stroke={S} strokeWidth="2.2" />
          <path d="M21 20.5 C21 12.5 43 12.5 43 20.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2" />
          <path d="M23.5 14 L25.5 6.5 L32 10.5 L38.5 6.5 L40.5 14 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="28.5" cy="21.5" r="1.5" fill={S} />
          <circle cx="35.5" cy="21.5" r="1.5" fill={S} />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={22} cy={56} />
          <path d="M16 26 L9.5 17.5" stroke={S} strokeWidth="3.8" strokeLinecap="round" />
          <path d="M13.5 28 H50.5 C50.5 40.5 42 45.5 32 45.5 C22 45.5 13.5 40.5 13.5 28 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" />
          <path d="M32 28 C32 13.5 50.5 13.5 50.5 28 Z" fill="#FFD3E2" stroke={S} strokeWidth="2.2" />
          <circle cx="22" cy="49.5" r="6.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <circle cx="42" cy="49.5" r="6.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <circle cx="22" cy="49.5" r="2.2" fill="url(#ma-pink)" />
          <circle cx="42" cy="49.5" r="2.2" fill="url(#ma-pink)" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={22} cy={56} />
          <polygon points="7.5,28 32,8.5 56.5,28" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="12.5" y="28" width="39" height="26.5" rx="2.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <rect x="17.5" y="33" width="9.5" height="9.5" rx="1.8" fill="#FFD8E8" stroke={S} strokeWidth="1.9" />
          <rect x="37" y="33" width="9.5" height="9.5" rx="1.8" fill="#FFD8E8" stroke={S} strokeWidth="1.9" />
          <path d="M27 54.5 V42 C27 38 37 38 37 42 V54.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="20" r="4.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={26} cy={56} />
          <rect x="7.5" y="12.5" width="49" height="40.5" rx="4.5" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" />
          <rect x="12.5" y="17.5" width="39" height="28.5" rx="2.2" fill="#4D1A35" />
          <path d="M12.5 17.5 H26 C20 28 22 38 12.5 46 Z" fill="#FFB0CC" stroke={S} strokeWidth="1.9" />
          <path d="M51.5 17.5 H38 C44 28 42 38 51.5 46 Z" fill="#FFB0CC" stroke={S} strokeWidth="1.9" />
          <circle cx="32" cy="33.5" r="6.5" fill="#FCE0C4" stroke={S} strokeWidth="1.7" />
          <path d="M26.5 46 C26.5 39.5 37.5 39.5 37.5 46 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <rect x="5.5" y="47" width="53" height="7.5" rx="2.8" fill="url(#ma-pink)" stroke={S} strokeWidth="2.2" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={23} cy={56} />
          <rect x="11" y="46" width="42" height="7.5" rx="3.5" fill="url(#ma-pink)" stroke={S} strokeWidth="2.2" />
          <line x1="20" y1="24" x2="20" y2="46" stroke="url(#ma-gold)" strokeWidth="3.2" />
          <line x1="32" y1="21" x2="32" y2="46" stroke="url(#ma-gold)" strokeWidth="3.6" />
          <line x1="44" y1="24" x2="44" y2="46" stroke="url(#ma-gold)" strokeWidth="3.2" />
          <path d="M9 26 L32 8 L55 26 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M18 26 L32 10 L46 26 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.7" />
          <circle cx="32" cy="7.5" r="3.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <circle cx="20" cy="36" r="4.5" fill="#FFB8CE" stroke={S} strokeWidth="1.6" />
          <circle cx="44" cy="36" r="4.5" fill="#FFB8CE" stroke={S} strokeWidth="1.6" />
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={24} cy={56} />
          <polygon points="10,24 16,9 22,24" fill="url(#ma-pink)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="42,24 48,9 54,24" fill="url(#ma-pink)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="24,18 32,4 40,18" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" strokeLinejoin="round" />
          <rect x="11" y="23" width="10" height="31" rx="2" fill="url(#ma-cream)" stroke={S} strokeWidth="2.1" />
          <rect x="43" y="23" width="10" height="31" rx="2" fill="url(#ma-cream)" stroke={S} strokeWidth="2.1" />
          <rect x="21" y="18" width="22" height="36" rx="2" fill="#FFF0F5" stroke={S} strokeWidth="2.2" />
          <path d="M27 54 V40 C27 35 37 35 37 40 V54 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="27" r="4" fill="url(#ma-pink)" stroke={S} strokeWidth="1.6" />
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={25} cy={56} />
          <circle cx="32" cy="31" r="17" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" />
          <circle cx="32" cy="31" r="12" fill="url(#ma-pink)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="31" r="6" fill="#FFF5F8" stroke={S} strokeWidth="1.7" />
          <path d="M12 29 H52" stroke="url(#ma-gold)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="19" cy="49" r="6.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.2" />
          <circle cx="45" cy="49" r="6.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.2" />
          <circle cx="19" cy="49" r="2.5" fill="url(#ma-gold)" />
          <circle cx="45" cy="49" r="2.5" fill="url(#ma-gold)" />
          <path d="M26 14 L28 7 L32 11 L36 7 L38 14 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={27} cy={56} />
          <rect x="6" y="47" width="52" height="7.5" rx="3" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
          <polygon points="8,24 14,10 20,24" fill="url(#ma-pink)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="44,24 50,10 56,24" fill="url(#ma-pink)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="22,19 32,3 42,19" fill="url(#ma-pink)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="9" y="24" width="46" height="24" rx="2.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" />
          <rect x="14" y="29" width="8" height="10" rx="2" fill="#FFB8CE" stroke={S} strokeWidth="1.6" />
          <rect x="42" y="29" width="8" height="10" rx="2" fill="#FFB8CE" stroke={S} strokeWidth="1.6" />
          <path d="M26 48 V34 C26 28 38 28 38 34 V48 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.1" />
          <circle cx="32" cy="14" r="3.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" />
        </g>
      );
  }
}

function renderPenguins(level: number) {
  switch (level) {
    case 1:
      return (
        <g>
          <GroundShadow rx={19} cy={54} />
          <polygon points="32,7.5 51,24 44.5,50.5 19.5,52.5 13,26" fill="url(#ma-ice)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="32,7.5 51,24 32,32 13,26" fill="#FFFFFF" opacity="0.65" />
          <line x1="21" y1="20" x2="29" y2="14" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    case 2:
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <path d="M32 11.5 C20.5 11.5 15.5 28 15.5 38.5 C15.5 47.5 23 52.5 32 52.5 C41 52.5 48.5 47.5 48.5 38.5 C48.5 28 43.5 11.5 32 11.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <path d="M17.5 33 L24 29 L29 36 L35 28 L41 35 L46.5 31" fill="none" stroke="#5A8FB5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="25" cy="23" rx="3.4" ry="6" transform="rotate(-18 25 23)" fill="url(#ma-gloss)" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <ellipse cx="25" cy="51.5" rx="5.8" ry="3.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="39" cy="51.5" rx="5.8" ry="3.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="32" cy="36" rx="15.5" ry="16.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="40" rx="10.2" ry="10.8" fill="url(#ma-cream)" />
          <circle cx="27" cy="29" r="2.4" fill={S} />
          <circle cx="37" cy="29" r="2.4" fill={S} />
          <circle cx="26.2" cy="28" r="0.9" fill="#FFFFFF" />
          <circle cx="36.2" cy="28" r="0.9" fill="#FFFFFF" />
          <polygon points="28,32 36,32 32,37.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={18} cy={55} />
          <ellipse cx="24" cy="52" rx="6.2" ry="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="40" cy="52" rx="6.2" ry="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="32" cy="33" rx="16.5" ry="20.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="38.5" rx="10.8" ry="13.2" fill="url(#ma-cream)" />
          <rect x="18.5" y="29" width="27" height="6.8" rx="3.4" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2" />
          <path d="M36 34.5 L42.5 44.5 L36.5 45.5 L33 35.5 Z" fill="url(#ma-ice)" stroke={S} strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="26.5" cy="21" r="2.4" fill="#FFFFFF" />
          <circle cx="37.5" cy="21" r="2.4" fill="#FFFFFF" />
          <circle cx="26.5" cy="21" r="1.2" fill={S} />
          <circle cx="37.5" cy="21" r="1.2" fill={S} />
          <polygon points="28,23 36,23 32,28.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={23} cy={54} />
          <path d="M9.5 49.5 H50.5 C54.5 49.5 55.5 44.5 52.5 42.5" fill="none" stroke="url(#ma-wood)" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="11.5" y="42" width="39" height="5.5" rx="2.5" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2" />
          <ellipse cx="30" cy="28" rx="12.5" ry="15.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          <ellipse cx="31" cy="31.5" rx="7.8" ry="10.2" fill="url(#ma-cream)" />
          <circle cx="27" cy="20" r="2" fill="#FFFFFF" />
          <circle cx="35" cy="20" r="2" fill="#FFFFFF" />
          <polygon points="31,21 39.5,23 31,26.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M21.5 16 C25.5 8.5 36.5 8.5 38.5 16 Z" fill="url(#ma-ice)" stroke={S} strokeWidth="1.9" />
          <circle cx="30" cy="8.5" r="3.2" fill="url(#ma-cream)" stroke={S} strokeWidth="1.5" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={19} cy={55} />
          <ellipse cx="24" cy="52" rx="6.2" ry="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="40" cy="52" rx="6.2" ry="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="32" cy="35" rx="16.5" ry="18.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="39" rx="10.8" ry="12.2" fill="url(#ma-cream)" />
          <path d="M17.5 19 L21 9.5 H43 L46.5 19 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.1" strokeLinejoin="round" />
          <rect x="16.5" y="18" width="31" height="4.8" rx="2.4" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="1.8" />
          <circle cx="32" cy="14" r="2.4" fill="url(#ma-gold)" />
          <circle cx="26.5" cy="27" r="2.1" fill="#FFFFFF" />
          <circle cx="37.5" cy="27" r="2.1" fill="#FFFFFF" />
          <polygon points="28,29 36,29 32,34.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M32 37.5 L25 34.5 V40.5 Z M32 37.5 L39 34.5 V40.5 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={22} cy={55} />
          <path d="M16 25.5 L9.5 50.5 H54.5 L48 25.5 Z" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="32" cy="36" rx="15.5" ry="17.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="40" rx="10.2" ry="11.8" fill="url(#ma-cream)" />
          <path d="M21.5 20 L24 9.5 L32 15.5 L40 9.5 L42.5 20 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="26.8" cy="27" r="2.1" fill="#FFFFFF" />
          <circle cx="37.2" cy="27" r="2.1" fill="#FFFFFF" />
          <polygon points="28,29 36,29 32,34.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );
    case 8:
      return (
        <g>
          <GroundShadow rx={26} cy={55} />
          <ellipse cx="32" cy="52" rx="26.5" ry="5.8" fill="url(#ma-ice)" stroke={S} strokeWidth="2" />
          <ellipse cx="20.5" cy="34" rx="11.2" ry="16.2" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="20.5" cy="38" rx="7.2" ry="10.8" fill="url(#ma-cream)" />
          <circle cx="17.5" cy="26" r="1.6" fill="#FFFFFF" />
          <circle cx="23.5" cy="26" r="1.6" fill="#FFFFFF" />
          <polygon points="18,28 23,28 20.5,32.5" fill="url(#ma-gold)" />
          <ellipse cx="43.5" cy="34" rx="11.2" ry="16.2" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="43.5" cy="38" rx="7.2" ry="10.8" fill="url(#ma-cream)" />
          <circle cx="40.5" cy="26" r="1.6" fill="#FFFFFF" />
          <circle cx="46.5" cy="26" r="1.6" fill="#FFFFFF" />
          <polygon points="41,28 46,28 43.5,32.5" fill="url(#ma-gold)" />
          <ellipse cx="32" cy="43" rx="8.8" ry="9.8" fill="url(#ma-steel)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="32" cy="45" rx="5.8" ry="6.2" fill="url(#ma-cream)" />
          <circle cx="29.5" cy="39" r="1.5" fill={S} />
          <circle cx="34.5" cy="39" r="1.5" fill={S} />
          <polygon points="30,41 34,41 32,44.2" fill="url(#ma-gold)" />
        </g>
      );
    case 9:
      return (
        <g>
          <GroundShadow rx={25} cy={55} />
          <path d="M9 48 C9 20 22 14 32 14 C42 14 55 20 55 48 Z" fill="url(#ma-ice)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M12 34 H52 M18 24 H46 M32 14 V34 M22 34 V48 M42 34 V48" stroke="#FFFFFF" strokeWidth="1.9" opacity="0.85" />
          <path d="M24 48 V37 C24 31 40 31 40 37 V48 Z" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          <rect x="7" y="47" width="50" height="7" rx="3.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 10:
      return (
        <g>
          <GroundShadow rx={25} cy={55} />
          <path d="M9 36 H55 L46 50 H18 Z" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M12 36 H52 L48 42 H16 Z" fill="url(#ma-ice)" />
          <line x1="30" y1="36" x2="30" y2="10" stroke="url(#ma-wood)" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 12 L48 31 H30 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="22" cy="30" r="6" fill="url(#ma-slate)" stroke={S} strokeWidth="1.9" />
          <polygon points="18,30 23,32 18,34" fill="url(#ma-gold)" />
          <path d="M7 51 Q18 47 32 51 T57 51" fill="none" stroke="url(#ma-ice)" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 11:
      return (
        <g>
          <GroundShadow rx={26} cy={56} />
          <polygon points="10,27 16,10 22,27" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="42,27 48,10 54,27" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="22,22 32,4 42,22" fill="url(#ma-ice)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="11" y="25" width="42" height="27" rx="3" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" />
          <path d="M26 52 V38 C26 32 38 32 38 38 V52 Z" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2" />
          <rect x="15" y="32" width="7" height="8" rx="1.5" fill="url(#ma-ice)" stroke={S} strokeWidth="1.5" />
          <rect x="42" y="32" width="7" height="8" rx="1.5" fill="url(#ma-ice)" stroke={S} strokeWidth="1.5" />
        </g>
      );
    case 12:
    default:
      return (
        <g>
          <GroundShadow rx={26} cy={56} />
          <ellipse cx="32" cy="52" rx="26" ry="5.5" fill="url(#ma-ice)" stroke={S} strokeWidth="2.1" />
          <path d="M11 49 C12 24 22 14 32 14 C42 14 52 24 53 49 Z" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2.3" />
          <ellipse cx="32" cy="37" rx="14.5" ry="15.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="40" rx="9.5" ry="11" fill="url(#ma-cream)" />
          <path d="M20 20 L23 8 L32 14 L41 8 L44 20 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="32" cy="14" r="2.6" fill="url(#ma-ice)" stroke={S} strokeWidth="1.2" />
          <circle cx="27" cy="29" r="2" fill="#FFFFFF" />
          <circle cx="37" cy="29" r="2" fill="#FFFFFF" />
          <polygon points="28,31 36,31 32,36" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      );
  }
}

function renderBonus(chainId: ChainId, level: number) {
  if (chainId === 'coin') {
    const count = Math.min(3, Math.ceil(level / 2));
    return (
      <g>
        <GroundShadow rx={20} cy={53} />
        <circle cx="32" cy="32" r="25" fill="url(#ma-glow-coin)" opacity="0.82" />
        {level >= 5 ? (
          <>
            <rect x="11" y="24" width="42" height="27" rx="5" fill="url(#ma-wood)" stroke={S} strokeWidth="2.5" />
            <path d="M11 28 L16 17 H48 L53 28 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="26" y="23" width="12" height="11" rx="2.8" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
            <circle cx="23.5" cy="20" r="4.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.3" />
            <circle cx="40.5" cy="20" r="4.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.3" />
            <TwinkleStar x={51} y={13} r={4.5} fill="#FFF7B2" stroke={S} />
          </>
        ) : (
          Array.from({ length: count }).map((_, idx) => {
            const dx = count === 1 ? 0 : idx === 0 ? -9 : idx === 1 ? 9 : 0;
            const dy = count === 1 ? 0 : idx === 2 ? -10 : 5;
            return (
              <g key={idx} transform={`translate(${dx} ${dy})`}>
                <circle cx="32" cy="32" r={level === 1 ? 14 : 16.8} fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" />
                <circle cx="32" cy="32" r={level === 1 ? 10 : 12.2} fill="#FFE566" stroke="#B8720C" strokeWidth="1.7" />
                <path d="M22 25 C25 20 33 19 38 22" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" fill="none" opacity="0.72" />
                <path d="M32 24.5 V39.5 M28 28.8 C28 25.8 36 25.8 36 28.8 C36 31.8 28 31.8 28 34.8 C28 37.8 36 37.8 36 34.8" stroke="#8C5006" strokeWidth="2.4" fill="none" strokeLinecap="round" />
              </g>
            );
          })
        )}
      </g>
    );
  }

  if (chainId === 'energy') {
    const scale = 0.8 + level * 0.08;
    return (
      <g>
        <GroundShadow rx={17} cy={55} />
        <g transform={`translate(32 32) scale(${scale}) translate(-32 -32)`}>
          <circle cx="32" cy="32" r="24" fill="url(#ma-glow-energy)" opacity="0.95" />
          <circle cx="32" cy="32" r="19" fill="#FFE866" opacity={level >= 3 ? 0.52 : 0.32} />
          <path d="M36.5 7.5 L15 35 H31 L26 56.5 L49.5 26.5 H33.5 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M33.5 14 L21 31 H31" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
          <TwinkleStar x={49} y={13} r={4} fill="#FFFFFF" stroke="#B87A08" />
        </g>
      </g>
    );
  }

  if (chainId === 'boostEnergy') {
    if (level >= 4) {
      // Full glossy Infinite Energy Booster Card
      return (
        <g>
          <GroundShadow rx={20} cy={56} />
          <circle cx="32" cy="31" r="26" fill="#22D3EE" opacity="0.28" />
          <rect x="11" y="7" width="42" height="49" rx="9" fill="url(#ma-blue)" stroke={S} strokeWidth="2.8" />
          <rect x="14.5" y="10.5" width="35" height="42" rx="6.5" fill="#0891B2" stroke="#E0F2FE" strokeWidth="1.8" />
          <path d="M16 12 H48 C48 20 38 24 16 25 Z" fill="#FFFFFF" opacity="0.3" />
          {/* Radiant golden bolt behind ∞ emblem */}
          <path d="M35 13 L21 31 H31 L27 48 L43 28 H33 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Crisp white infinity pill badge */}
          <rect x="17" y="34" width="30" height="14" rx="7" fill="#FFFDF4" stroke={S} strokeWidth="1.8" />
          <path
            d="M24.5 41 C24.5 38.2 28.5 38.2 32 41 C35.5 43.8 39.5 43.8 39.5 41 C39.5 38.2 35.5 38.2 32 41 C28.5 43.8 24.5 43.8 24.5 41 Z"
            fill="none"
            stroke="#0E7490"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <TwinkleStar x={49} y={11} r={4.2} fill="#FFF7B2" stroke={S} />
          <TwinkleStar x={14} y={17} r={3} fill="#FFFFFF" stroke="#0E7490" />
        </g>
      );
    }
    const scale = 0.72 + level * 0.1;
    return (
      <g>
        <GroundShadow rx={16} cy={54} />
        <g transform={`translate(32 32) scale(${scale}) translate(-32 -32)`}>
          <circle cx="32" cy="32" r="22" fill="#22D3EE" opacity={0.18 + level * 0.08} />
          {level >= 2 && (
            <rect x="16" y="13" width="32" height="38" rx="7" fill="#0891B2" stroke={S} strokeWidth="2.3" opacity="0.92" />
          )}
          {level >= 3 && (
            <rect x="19" y="16" width="26" height="32" rx="5" fill="#22D3EE" stroke="#E0F7FA" strokeWidth="1.5" opacity="0.88" />
          )}
          <path d="M35.5 11 L17 34 H30 L26.5 53 L47 28 H34 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32.5 17 L22.5 30.5 H30.5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
          {level >= 2 && <TwinkleStar x={48} y={15} r={3.6} fill="#FFFFFF" stroke="#0E7490" />}
          {level >= 3 && <TwinkleStar x={16} y={45} r={3.4} fill="#FFF7B2" stroke="#0E7490" />}
        </g>
      </g>
    );
  }

  if (chainId === 'boostRecharge') {
    if (level >= 4) {
      // Full glossy Generator Instant Recharge Card
      return (
        <g>
          <GroundShadow rx={20} cy={56} />
          <circle cx="32" cy="31" r="26" fill="#34D399" opacity="0.28" />
          <rect x="11" y="7" width="42" height="49" rx="9" fill="url(#ma-green)" stroke={S} strokeWidth="2.8" />
          <rect x="14.5" y="10.5" width="35" height="42" rx="6.5" fill="#059669" stroke="#D1FAE5" strokeWidth="1.8" />
          <path d="M16 12 H48 C48 20 38 24 16 25 Z" fill="#FFFFFF" opacity="0.3" />
          {/* Clockwise refresh ring */}
          <path d="M43 31 A11 11 0 1 1 38 21.5" fill="none" stroke="#FFFDF4" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="34,16 44.5,19 37.5,27" fill="#FFE066" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
          {/* Inner fast lightning dot */}
          <path d="M33.5 24.5 L27 32.5 H32 L30 39 L37 30.5 H32 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" strokeLinejoin="round" />
          <TwinkleStar x={49} y={11} r={4.2} fill="#FFF7B2" stroke={S} />
          <TwinkleStar x={14} y={46} r={3} fill="#D1FAE5" stroke="#065F46" />
        </g>
      );
    }
    const scale = 0.72 + level * 0.1;
    return (
      <g>
        <GroundShadow rx={16} cy={54} />
        <g transform={`translate(32 32) scale(${scale}) translate(-32 -32)`}>
          <circle cx="32" cy="32" r="22" fill="#34D399" opacity={0.18 + level * 0.08} />
          {level >= 2 && (
            <rect x="16" y="13" width="32" height="38" rx="7" fill="#059669" stroke={S} strokeWidth="2.3" opacity="0.92" />
          )}
          {/* Golden gear / timer motif */}
          <circle cx="32" cy="32" r="13.5" fill="url(#ma-green)" stroke={S} strokeWidth="2.4" />
          <circle cx="32" cy="32" r="8.5" fill="#FFFDF4" stroke="#065F46" strokeWidth="1.8" />
          <path d="M32 25 V32 L37 35" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {level >= 2 && (
            <path d="M43 22 L47 17" stroke="#FFE066" strokeWidth="2.6" strokeLinecap="round" />
          )}
          {level >= 3 && <TwinkleStar x={48} y={15} r={3.6} fill="#FFF7B2" stroke="#065F46" />}
        </g>
      </g>
    );
  }

  if (chainId === 'boostUpgrade') {
    if (level >= 4) {
      // Full glossy Item Level-Up Booster Card
      return (
        <g>
          <GroundShadow rx={20} cy={56} />
          <circle cx="32" cy="31" r="26" fill="#C084FC" opacity="0.3" />
          <rect x="11" y="7" width="42" height="49" rx="9" fill="url(#ma-purple)" stroke={S} strokeWidth="2.8" />
          <rect x="14.5" y="10.5" width="35" height="42" rx="6.5" fill="#7E22CE" stroke="#FDE68A" strokeWidth="2" />
          <path d="M16 12 H48 C48 20 38 24 16 25 Z" fill="#FFFFFF" opacity="0.32" />
          {/* Bold golden UP arrow */}
          <polygon points="32,14 45,29 37.5,29 37.5,41 26.5,41 26.5,29 19,29" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Crisp +1 pill badge */}
          <rect x="20" y="38" width="24" height="12" rx="6" fill="#FFFDF4" stroke={S} strokeWidth="1.7" />
          <text x="32" y="47" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#6B21A8" fontFamily="Rubik, sans-serif">
            +1
          </text>
          <TwinkleStar x={49} y={11} r={4.3} fill="#FFF7B2" stroke={S} />
          <TwinkleStar x={14} y={16} r={3.2} fill="#F3E8FF" stroke="#581C87" />
        </g>
      );
    }
    const scale = 0.72 + level * 0.1;
    return (
      <g>
        <GroundShadow rx={16} cy={54} />
        <g transform={`translate(32 32) scale(${scale}) translate(-32 -32)`}>
          <circle cx="32" cy="32" r="22" fill="#C084FC" opacity={0.18 + level * 0.08} />
          {level >= 2 && (
            <rect x="16" y="13" width="32" height="38" rx="7" fill="#7E22CE" stroke={S} strokeWidth="2.3" opacity="0.92" />
          )}
          <polygon
            points="32,12 42,26 36,26 36,48 28,48 28,26 22,26"
            fill="url(#ma-gold)"
            stroke={S}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {level >= 2 && <circle cx="32" cy="38" r="3" fill="#FFF7B2" opacity="0.85" />}
          {level >= 3 && <TwinkleStar x={48} y={15} r={3.8} fill="#FFF7B2" stroke="#581C87" />}
          {level >= 3 && <TwinkleStar x={16} y={44} r={3.2} fill="#FFFFFF" stroke="#581C87" />}
        </g>
      </g>
    );
  }

  const scale = 0.8 + level * 0.08;
  return (
    <g>
      <GroundShadow rx={17} cy={55} />
      <g transform={`translate(32 32) scale(${scale}) translate(-32 -32)`}>
        <circle cx="32" cy="32" r="24" fill="url(#ma-glow-xp)" opacity="0.95" />
        <circle cx="32" cy="32" r="18.5" fill="#7AC8FF" opacity={level >= 3 ? 0.48 : 0.28} />
        <path d="M32 8 L39 23 L55 25 L43 36.5 L46 53 L32 44.8 L18 53 L21 36.5 L9 25 L25 23 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M32 15.5 L36 24.5 L23.5 27 Z" fill="#FFFFFF" opacity="0.58" />
        <TwinkleStar x={49} y={12} r={3.8} fill="#FFFFFF" stroke="#1E4E8C" />
      </g>
    </g>
  );
}

function renderArt(level: number) {
  switch (level) {
    case 1: // Олівець
      return (
        <g>
          <GroundShadow rx={16} cy={54} />
          <g transform="rotate(-38 32 32)">
            <rect x="26" y="12" width="12" height="34" rx="2" fill="url(#ma-purple)" stroke={S} strokeWidth="2.4" />
            <rect x="26" y="12" width="12" height="7" rx="1.5" fill="url(#ma-pink)" stroke={S} strokeWidth="2" />
            <rect x="26" y="18" width="12" height="4" fill="url(#ma-steel)" stroke={S} strokeWidth="1.8" />
            <polygon points="26,46 38,46 32,57" fill="#FDE3B8" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="30,53 34,53 32,57" fill="#6B3782" />
          </g>
        </g>
      );
    case 2: // Пензлик
      return (
        <g>
          <GroundShadow rx={16} cy={54} />
          <g transform="rotate(32 32 32)">
            <rect x="27" y="24" width="10" height="29" rx="5" fill="url(#ma-purple)" stroke={S} strokeWidth="2.4" />
            <rect x="26" y="19" width="12" height="7" rx="2" fill="url(#ma-steel)" stroke={S} strokeWidth="2" />
            <path d="M26 19 C24 10 32 5 38 12 C40 16 38 19 38 19 Z" fill="#C06CF2" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M28 11 C31 7 35 9 36 13" stroke="#F5E6FF" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </g>
      );
    case 3: // Акварель
      return (
        <g>
          <GroundShadow rx={22} cy={53} />
          <rect x="10" y="19" width="44" height="28" rx="6" fill="#F5E8FF" stroke={S} strokeWidth="2.6" />
          {[
            ['#7E22CE', 18, 28],
            ['#9333EA', 28, 28],
            ['#A855F7', 38, 28],
            ['#C084FC', 46, 28],
            ['#6B21A8', 18, 39],
            ['#D946EF', 28, 39],
            ['#E879F9', 38, 39],
            ['#F0ABFC', 46, 39],
          ].map(([c, cx, cy], i) => (
            <circle key={i} cx={Number(cx)} cy={Number(cy)} r="4" fill={String(c)} stroke={S} strokeWidth="1.4" />
          ))}
        </g>
      );
    case 4: // Ескіз
      return (
        <g>
          <GroundShadow rx={20} cy={54} />
          <rect x="14" y="11" width="36" height="42" rx="4" fill="#FCF7FF" stroke={S} strokeWidth="2.5" />
          <rect x="14" y="11" width="6.5" height="42" rx="2.5" fill="url(#ma-purple)" stroke={S} strokeWidth="1.8" />
          <path d="M24 39 Q30 25 38 33 T45 26" stroke="#7E22CE" strokeWidth="2.3" fill="none" strokeLinecap="round" />
          <circle cx="30" cy="21" r="4.5" fill="none" stroke="#9D4EDD" strokeWidth="2.2" />
          <rect x="24" y="45" width="18" height="3" rx="1.5" fill="#D8B4FE" />
        </g>
      );
    case 5: // Палітра
      return (
        <g>
          <GroundShadow rx={22} cy={53} />
          <path d="M10 35 C10 18 24 12 40 16 C52 19 56 30 52 40 C48 50 34 52 24 48 C19 46 21 39 16 39 C12 39 10 38 10 35 Z" fill="#F5E8FF" stroke={S} strokeWidth="2.6" />
          <circle cx="22" cy="25" r="4.5" fill="#9333EA" stroke={S} strokeWidth="1.6" />
          <circle cx="34" cy="21" r="4.5" fill="#C084FC" stroke={S} strokeWidth="1.6" />
          <circle cx="44" cy="28" r="4.5" fill="#D946EF" stroke={S} strokeWidth="1.6" />
          <circle cx="41" cy="40" r="4.5" fill="#6B21A8" stroke={S} strokeWidth="1.6" />
          <circle cx="29" cy="42" r="4.2" fill="#E879F9" stroke={S} strokeWidth="1.6" />
        </g>
      );
    case 6: // Картина
      return (
        <g>
          <GroundShadow rx={22} cy={54} />
          <rect x="9" y="13" width="46" height="38" rx="4" fill="url(#ma-purple)" stroke={S} strokeWidth="2.7" />
          <rect x="15" y="19" width="34" height="26" rx="2" fill="#F3E3FF" stroke={S} strokeWidth="1.8" />
          <circle cx="24" cy="27" r="4.5" fill="url(#ma-gold)" />
          <path d="M15 41 L26 28 L34 36 L40 30 L49 41 Z" fill="url(#ma-purple)" stroke={S} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      );
    case 7: // Статуетка
      return (
        <g>
          <GroundShadow rx={18} cy={55} />
          <rect x="19" y="45" width="26" height="9" rx="3" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="31" rx="10" ry="14" fill="url(#ma-cream)" stroke={S} strokeWidth="2.5" />
          <circle cx="32" cy="14" r="6.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" />
          <path d="M23 26 C18 28 19 36 24 38" fill="none" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M41 26 C46 28 45 36 40 38" fill="none" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 8: // Шедевр
    default:
      return (
        <g>
          <GroundShadow rx={24} cy={55} />
          <circle cx="32" cy="31" r="22" fill="#F3DCFF" opacity="0.7" />
          <rect x="8" y="11" width="48" height="41" rx="5" fill="url(#ma-brass)" stroke={S} strokeWidth="2.8" />
          <rect x="14" y="17" width="36" height="29" rx="2.5" fill="#6D3782" stroke={S} strokeWidth="1.8" />
          <path d="M16 42 Q26 24 36 33 T48 22" stroke="#FFE96A" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="24" r="5" fill="#FF9EC4" />
          <path d="M32 5 L34.5 10.5 L40 12 L34.5 13.5 L32 19 L29.5 13.5 L24 12 L29.5 10.5 Z" fill="#FFE96A" stroke={S} strokeWidth="1.6" />
        </g>
      );
  }
}

function renderMusic(level: number) {
  switch (level) {
    case 1: // Нота
      return (
        <g>
          <GroundShadow rx={15} cy={54} />
          <ellipse cx="24" cy="43" rx="9" ry="7" transform="rotate(-18 24 43)" fill="url(#ma-red)" stroke={S} strokeWidth="2.5" />
          <path d="M31.5 41 V13 L48 18 V27 L31.5 22" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );
    case 2: // Маракас
      return (
        <g>
          <GroundShadow rx={16} cy={54} />
          <g transform="rotate(-32 32 32)">
            <rect x="28.5" y="32" width="7" height="21" rx="3" fill="url(#ma-wood)" stroke={S} strokeWidth="2.2" />
            <ellipse cx="32" cy="21" rx="12" ry="14" fill="url(#ma-pink)" stroke={S} strokeWidth="2.6" />
            <path d="M21 20 H43" stroke="url(#ma-red)" strokeWidth="4.2" />
            <path d="M22 26 H42" stroke="url(#ma-gold)" strokeWidth="3.2" />
          </g>
        </g>
      );
    case 3: // Тамбурин
      return (
        <g>
          <GroundShadow rx={21} cy={53} />
          <circle cx="32" cy="31" r="20" fill="url(#ma-cream)" stroke={S} strokeWidth="2.8" />
          <circle cx="32" cy="31" r="14.5" fill="none" stroke="url(#ma-red)" strokeWidth="3.5" />
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <circle key={d} cx="32" cy="11" r="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" transform={`rotate(${d} 32 31)`} />
          ))}
        </g>
      );
    case 4: // Флейта
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <g transform="rotate(-40 32 32)">
            <rect x="26" y="7" width="12" height="50" rx="5" fill="url(#ma-red)" stroke={S} strokeWidth="2.5" />
            <rect x="26" y="13" width="12" height="4" fill="url(#ma-gold)" />
            {[20, 28, 36, 44].map((y) => (
              <circle key={y} cx="32" cy={y} r="2.6" fill="#FFF0F4" stroke={S} strokeWidth="0.9" />
            ))}
          </g>
        </g>
      );
    case 5: // Гітара
      return (
        <g>
          <GroundShadow rx={19} cy={55} />
          <g transform="rotate(26 32 32)">
            <rect x="29" y="6" width="6" height="24" rx="2" fill="url(#ma-wood)" stroke={S} strokeWidth="2.2" />
            <ellipse cx="32" cy="39" rx="13.5" ry="14.5" fill="url(#ma-red)" stroke={S} strokeWidth="2.6" />
            <circle cx="32" cy="39" r="5" fill={S} stroke="#FFE0E8" strokeWidth="1.4" />
            <rect x="27" y="47" width="10" height="3.2" rx="1.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" />
          </g>
        </g>
      );
    case 6: // Скрипка
      return (
        <g>
          <GroundShadow rx={19} cy={55} />
          <g transform="rotate(-22 32 32)">
            <rect x="29.5" y="6" width="5" height="22" rx="2" fill={S} />
            <path d="M22 28 C16 32 19 37 23 39 C17 43 17 53 32 54 C47 53 47 43 41 39 C45 37 48 32 42 28 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="30.5" y="31" width="3" height="19" fill={S} />
          </g>
        </g>
      );
    case 7: // Барабан
      return (
        <g>
          <GroundShadow rx={22} cy={54} />
          <rect x="11" y="21" width="42" height="28" rx="6" fill="url(#ma-red)" stroke={S} strokeWidth="2.7" />
          <path d="M12 29 L22 47 L32 29 L42 47 L52 29" stroke="#FFE98A" strokeWidth="2.6" fill="none" strokeLinejoin="round" />
          <ellipse cx="32" cy="22" rx="21" ry="8.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.6" />
          <line x1="16" y1="12" x2="35" y2="23" stroke="url(#ma-wood)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="35" cy="23" r="3" fill="#FFFDF5" stroke={S} strokeWidth="1.6" />
        </g>
      );
    case 8: // Золотий саксофон
    default:
      return (
        <g>
          <GroundShadow rx={20} cy={55} />
          <circle cx="32" cy="31" r="22" fill="#FFE8A3" opacity="0.55" />
          <path d="M16 14 H26 L31 44 C32 50 40 50 42 42 L45 32" fill="none" stroke={S} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 14 H26 L31 44 C32 50 40 50 42 42 L45 32" fill="none" stroke="url(#ma-gold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="45.5" cy="30" rx="8.5" ry="5" transform="rotate(14 45.5 30)" fill="url(#ma-brass)" stroke={S} strokeWidth="2.4" />
          <circle cx="28" cy="26" r="2.2" fill="#FFFDF5" stroke={S} strokeWidth="1.2" />
          <circle cx="30" cy="33" r="2.2" fill="#FFFDF5" stroke={S} strokeWidth="1.2" />
        </g>
      );
  }
}

function renderPicnic(level: number) {
  switch (level) {
    case 1: // Ягідка
      return (
        <g>
          <GroundShadow rx={14} cy={52} />
          <circle cx="32" cy="35" r="14" fill="url(#ma-crust)" stroke={S} strokeWidth="2.6" />
          <circle cx="27" cy="30" r="3.5" fill="#FFFFFF" opacity="0.55" />
          <path d="M27 22 L32 27 L37 22" fill="none" stroke="#9A4E0B" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 2: // Вишенька
      return (
        <g>
          <GroundShadow rx={19} cy={53} />
          <path d="M22 36 Q28 14 34 11 Q39 14 44 37" fill="none" stroke="#2D7D46" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="40" cy="14" rx="6" ry="3.2" transform="rotate(-24 40 14)" fill="#59C96E" stroke={S} strokeWidth="1.8" />
          <circle cx="22" cy="40" r="10.5" fill="url(#ma-honey)" stroke={S} strokeWidth="2.5" />
          <circle cx="43" cy="41" r="10.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.5" />
          <circle cx="19" cy="36.5" r="2.6" fill="#FFFFFF" opacity="0.6" />
          <circle cx="40" cy="37.5" r="2.6" fill="#FFFFFF" opacity="0.6" />
        </g>
      );
    case 3: // Яблуко
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <path d="M32 16 Q36 9 39 11" stroke={S} strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse cx="39" cy="14" rx="6.5" ry="3.5" transform="rotate(-24 39 14)" fill="url(#ma-green)" stroke={S} strokeWidth="1.8" />
          <path d="M32 20 C20 14 11 26 14 40 C17 51 26 54 32 50 C38 54 47 51 50 40 C53 26 44 14 32 20 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.7" />
          <ellipse cx="23" cy="30" rx="3.8" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(15 23 30)" />
        </g>
      );
    case 4: // Апельсин
      return (
        <g>
          <GroundShadow rx={19} cy={54} />
          <circle cx="32" cy="34" r="19" fill="url(#ma-crust)" stroke={S} strokeWidth="2.8" />
          <ellipse cx="37" cy="13" rx="6.5" ry="3.6" transform="rotate(-20 37 13)" fill="url(#ma-green)" stroke={S} strokeWidth="1.8" />
          <ellipse cx="24" cy="27" rx="4.8" ry="7" fill="#FFE0B0" opacity="0.45" transform="rotate(20 24 27)" />
          <circle cx="40" cy="38" r="1.4" fill="#B3651C" opacity="0.55" />
          <circle cx="36" cy="43" r="1.4" fill="#B3651C" opacity="0.55" />
        </g>
      );
    case 5: // Полуниця
      return (
        <g>
          <GroundShadow rx={17} cy={54} />
          <path d="M16 24 C16 15 48 15 48 24 C48 40 36 53 32 53 C28 53 16 40 16 24 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.7" />
          <path d="M20 19 L26 12 L32 18 L38 12 L44 19 L38 22 L32 19 L26 22 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          {[[26,28],[38,28],[32,35],[25,40],[39,40],[32,45]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="1.8" fill="#FFF3B8" />
          ))}
        </g>
      );
    case 6: // Виноград
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <ellipse cx="36" cy="12" rx="7" ry="4" transform="rotate(-18 36 12)" fill="url(#ma-green)" stroke={S} strokeWidth="1.9" />
          {[[23,23],[32,22],[41,23],[27,31],[36,31],[32,39],[24,39],[40,39],[32,47]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="7.2" fill="url(#ma-honey)" stroke={S} strokeWidth="2.1" />
          ))}
        </g>
      );
    case 7: // Ананас
      return (
        <g>
          <GroundShadow rx={18} cy={55} />
          <path d="M22 23 L17 9 L27 17 L32 5 L37 17 L47 9 L42 23 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="32" cy="39" rx="14.5" ry="16" fill="url(#ma-gold)" stroke={S} strokeWidth="2.7" />
          <path d="M21 31 L42 47 M21 47 L42 31 M25 26 L44 40 M20 39 L38 52" stroke="#B3651C" strokeWidth="2" opacity="0.65" />
        </g>
      );
    case 8: // Фруктовий кошик
    default:
      return (
        <g>
          <GroundShadow rx={24} cy={55} />
          <circle cx="32" cy="31" r="22" fill="#FFE8C2" opacity="0.65" />
          <circle cx="22" cy="24" r="9.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" />
          <circle cx="42" cy="23" r="9.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" />
          <circle cx="32" cy="19" r="9" fill="url(#ma-honey)" stroke={S} strokeWidth="2.4" />
          <path d="M9 30 H55 L49 52 C48 54 45 55 42 55 H22 C19 55 16 54 15 52 Z" fill="url(#ma-wicker)" stroke={S} strokeWidth="2.7" strokeLinejoin="round" />
          <rect x="7" y="27" width="50" height="7" rx="3.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.5" />
        </g>
      );
  }
}

function renderCamping(level: number) {
  switch (level) {
    case 1: // Сірники
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <rect x="17" y="24" width="30" height="27" rx="4" fill="url(#ma-cream)" stroke={S} strokeWidth="2.5" />
          <rect x="17" y="24" width="30" height="10" rx="3" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" />
          <line x1="25" y1="24" x2="25" y2="12" stroke="url(#ma-wood)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="25" cy="11" r="4.2" fill="url(#ma-emerald)" stroke={S} strokeWidth="1.8" />
          <line x1="38" y1="24" x2="38" y2="14" stroke="url(#ma-wood)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="13" r="4.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
        </g>
      );
    case 2: // Компас
      return (
        <g>
          <GroundShadow rx={19} cy={54} />
          <circle cx="32" cy="10" r="4" fill="none" stroke="url(#ma-gold)" strokeWidth="3" />
          <circle cx="32" cy="34" r="19" fill="url(#ma-brass)" stroke={S} strokeWidth="2.7" />
          <circle cx="32" cy="34" r="14" fill="#FFFDF5" stroke={S} strokeWidth="1.8" />
          <polygon points="32,22 36,34 32,46 28,34" fill="#0D9488" />
          <polygon points="32,34 36,34 32,46 28,34" fill="#134E4A" />
          <circle cx="32" cy="34" r="2.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
        </g>
      );
    case 3: // Ліхтарик
      return (
        <g>
          <GroundShadow rx={18} cy={55} />
          <path d="M23 14 C23 7 41 7 41 14" fill="none" stroke={S} strokeWidth="3.2" strokeLinecap="round" />
          <rect x="20" y="18" width="24" height="31" rx="6" fill="#FFF5B8" stroke={S} strokeWidth="2.6" />
          <rect x="17" y="15" width="30" height="7" rx="3" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.4" />
          <rect x="17" y="45" width="30" height="8" rx="3" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="33" rx="6.5" ry="9" fill="#FFE066" opacity="0.9" />
        </g>
      );
    case 4: // Термос
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <rect x="22" y="9" width="20" height="10" rx="3" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" />
          <rect x="18" y="18" width="28" height="35" rx="7" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.7" />
          <rect x="19" y="30" width="26" height="8" fill="#E8FFFB" opacity="0.88" />
          <ellipse cx="25" cy="36" rx="2.5" ry="11" fill="#FFFFFF" opacity="0.4" />
        </g>
      );
    case 5: // Вогнище
      return (
        <g>
          <GroundShadow rx={22} cy={54} />
          <rect x="12" y="42" width="40" height="9" rx="4" transform="rotate(14 32 46)" fill="url(#ma-wood)" stroke={S} strokeWidth="2.4" />
          <rect x="12" y="42" width="40" height="9" rx="4" transform="rotate(-14 32 46)" fill="url(#ma-wood)" stroke={S} strokeWidth="2.4" />
          <path d="M32 10 C42 22 46 31 44 39 C42 46 22 46 20 39 C18 31 24 22 32 10 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 20 C38 28 39 34 37 40 C35 44 29 44 27 40 C25 34 27 28 32 20 Z" fill="url(#ma-gold)" />
        </g>
      );
    case 6: // Намет
      return (
        <g>
          <GroundShadow rx={25} cy={54} />
          <polygon points="32,12 58,50 6,50" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="32,12 43,50 21,50" fill="#FFE680" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="32,27 39,50 25,50" fill="#214E43" stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );
    case 7: // Мапа скарбів
      return (
        <g>
          <GroundShadow rx={22} cy={54} />
          <rect x="10" y="13" width="44" height="38" rx="6" fill="url(#ma-cream)" stroke={S} strokeWidth="2.7" />
          <path d="M18 42 Q26 24 34 35 T45 22" stroke="#D9822B" strokeWidth="2.5" strokeDasharray="4 3" fill="none" />
          <path d="M40 19 L48 27 M48 19 L40 27" stroke="#DE4652" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="20" cy="40" r="3.5" fill="url(#ma-emerald)" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 8: // Зірка мандрівника
    default:
      return (
        <g>
          <GroundShadow rx={20} cy={55} />
          <circle cx="32" cy="31" r="24" fill="#B8F0E0" opacity="0.65" />
          <path d="M32 6 L39.5 22 L56.5 24 L43.8 36 L47 53 L32 44.5 L17 53 L20.2 36 L7.5 24 L24.5 22 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.7" strokeLinejoin="round" />
          <circle cx="32" cy="31" r="8.5" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.2" />
          <circle cx="32" cy="31" r="3" fill="#FFFFFF" />
        </g>
      );
  }
}

function renderGenPart(chainId: ChainId, level: number) {
  const isLv1 = level <= 1;
  const isLv2 = level === 2;
  const cs = CHAIN_STYLE[chainId];
  return (
    <g>
      <GroundShadow rx={22} cy={55} />
      <circle cx="32" cy="33" r="30" fill={`url(#ma-glow-${chainId})`} opacity={isLv1 ? 0.52 : isLv2 ? 0.7 : 0.88} />
      {/* Chain-tinted blueprint / reinforced crate / festive golden ready-to-merge chest */}
      {isLv1 ? (
        <g>
          <rect
            x="6.5"
            y="8.5"
            width="51"
            height="47"
            rx="12"
            fill={cs.soft}
            stroke={cs.accent}
            strokeWidth="2.8"
            strokeDasharray="6 3.2"
          />
          <rect x="10.5" y="12.5" width="43" height="39" rx="9" fill="url(#ma-item-shine)" />
        </g>
      ) : isLv2 ? (
        <g>
          <rect
            x="5.5"
            y="7.5"
            width="53"
            height="49"
            rx="12"
            fill={cs.accent}
            stroke={S}
            strokeWidth="2.8"
          />
          <rect x="10.5" y="12.5" width="43" height="39" rx="8" fill={cs.soft} stroke={cs.deep} strokeWidth="1.9" />
          <rect x="11.5" y="13.5" width="41" height="17" rx="6" fill="url(#ma-gloss)" opacity="0.6" />
          {/* Corner brass rivets */}
          <circle cx="12" cy="14" r="2.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
          <circle cx="52" cy="14" r="2.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
          <circle cx="12" cy="50" r="2.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
          <circle cx="52" cy="50" r="2.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
        </g>
      ) : (
        <g>
          <rect
            x="5"
            y="7"
            width="54"
            height="50"
            rx="13"
            fill="url(#ma-gold)"
            stroke={S}
            strokeWidth="3"
          />
          <rect x="10" y="12" width="44" height="40" rx="9" fill={cs.soft} stroke={cs.accent} strokeWidth="2.2" />
          <rect x="11" y="13" width="42" height="17" rx="7" fill="url(#ma-gloss)" opacity="0.65" />
          {/* Top festive bow matching generator chain accent */}
          <path d="M32 9 C24 2 18 7 23 11 Z" fill={cs.accent} stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M32 9 C40 2 46 7 41 11 Z" fill={cs.accent} stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="32" cy="9" r="3" fill="#FFF3A8" stroke={S} strokeWidth="1.6" />
        </g>
      )}

      {/* Miniature preview of the generator being assembled */}
      <g transform="translate(32 33.5) scale(0.62) translate(-32 -32)" opacity={isLv1 ? 0.78 : isLv2 ? 0.94 : 1}>
        {renderGenerator(chainId)}
      </g>

      {/* Small stage indicator badge top-right */}
      {isLv1 && (
        <g>
          <circle cx="51" cy="14" r="6.8" fill={cs.accent} stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M51 11 V17 M48 14 H54" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {isLv2 && (
        <g>
          <circle cx="51" cy="14" r="7" fill={cs.accent} stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M48 14 H54 M51 11 V17" stroke="#FFF9D6" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {!isLv1 && !isLv2 && <TwinkleStar x={52} y={13} r={6} fill="#FFE96A" stroke={S} />}
    </g>
  );
}

function renderMarine(level: number) {
  switch (level) {
    case 1: // Мушля
      return (
        <g>
          <GroundShadow rx={19} cy={53} />
          <path d="M12 36 C12 18 22 12 32 12 C42 12 52 18 52 36 L40 50 H24 Z" fill="url(#ma-marine)" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M32 14 V48 M23 18 L28 48 M41 18 L36 48 M16 27 L25 48 M48 27 L39 48" stroke="#DBEAFE" strokeWidth="1.9" strokeLinecap="round" opacity="0.72" />
          <rect x="22" y="47" width="20" height="5" rx="2.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 2: // Морська зірка
      return (
        <g>
          <GroundShadow rx={19} cy={54} />
          <path d="M32 9 L39 24 L55 25.5 L42.5 36.5 L46.5 52.5 L32 44 L17.5 52.5 L21.5 36.5 L9 25.5 L25 24 Z" fill="url(#ma-marine)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="31" r="4.2" fill="#DBEAFE" />
          <circle cx="26" cy="28" r="1.8" fill="#FFFFFF" />
          <circle cx="38" cy="28" r="1.8" fill="#FFFFFF" />
          <circle cx="32" cy="20" r="1.8" fill="#FFFFFF" />
        </g>
      );
    case 3: // Корал
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <path d="M32 52 V28 M32 36 C24 34 18 28 19 20 M32 34 C40 32 46 25 45 17 M25 28 C25 21 28 15 32 13 M39 26 C39 19 36 16 32 14" stroke={S} strokeWidth="9.5" strokeLinecap="round" fill="none" />
          <path d="M32 52 V28 M32 36 C24 34 18 28 19 20 M32 34 C40 32 46 25 45 17 M25 28 C25 21 28 15 32 13 M39 26 C39 19 36 16 32 14" stroke="url(#ma-marine)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <circle cx="19" cy="19" r="3.2" fill="#DBEAFE" />
          <circle cx="45" cy="16" r="3.2" fill="#DBEAFE" />
          <circle cx="32" cy="12" r="3.2" fill="#DBEAFE" />
        </g>
      );
    case 4: // Перлина
      return (
        <g>
          <GroundShadow rx={22} cy={54} />
          <path d="M10 38 C10 20 20 12 32 12 C44 12 54 20 54 38 Z" fill="url(#ma-marine)" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M10 38 C10 49 20 53 32 53 C44 53 54 49 54 38 Z" fill="#1E3A8A" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="11.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="28" cy="31" rx="4" ry="2.6" fill="#FFFFFF" transform="rotate(-25 28 31)" />
        </g>
      );
    case 5: // Пляшка з картою
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <g transform="rotate(28 32 32)">
            <rect x="27" y="9" width="10" height="10" rx="2" fill="url(#ma-wood)" stroke={S} strokeWidth="2" />
            <rect x="26" y="16" width="12" height="8" rx="2" fill="url(#ma-marine)" stroke={S} strokeWidth="2.2" />
            <rect x="19" y="23" width="26" height="29" rx="9" fill="url(#ma-marine)" stroke={S} strokeWidth="2.5" opacity="0.92" />
            <rect x="26" y="31" width="12" height="16" rx="2.5" transform="rotate(-12 32 39)" fill="url(#ma-cream)" stroke="#1E3A8A" strokeWidth="1.6" />
            <line x1="23" y1="29" x2="23" y2="45" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
          </g>
        </g>
      );
    case 6: // Якір
      return (
        <g>
          <GroundShadow rx={18} cy={55} />
          <circle cx="32" cy="14" r="5" fill="none" stroke="url(#ma-marine)" strokeWidth="4.2" />
          <path d="M32 19 V51 M21 26 H43 M14 39 C14 55 50 55 50 39" stroke={S} strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M32 19 V51 M21 26 H43 M14 39 C14 55 50 55 50 39" stroke="url(#ma-marine)" strokeWidth="4.8" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="14" r="5" fill="none" stroke="url(#ma-gold)" strokeWidth="2.2" />
        </g>
      );
    case 7: // Штурвал
      return (
        <g>
          <GroundShadow rx={21} cy={55} />
          {[0, 45, 90, 135].map((d) => (
            <line key={d} x1="32" y1="8" x2="32" y2="56" stroke={S} strokeWidth="6" strokeLinecap="round" transform={`rotate(${d} 32 32)`} />
          ))}
          {[0, 45, 90, 135].map((d) => (
            <line key={`b-${d}`} x1="32" y1="8" x2="32" y2="56" stroke="url(#ma-marine)" strokeWidth="2.8" strokeLinecap="round" transform={`rotate(${d} 32 32)`} />
          ))}
          <circle cx="32" cy="32" r="15" fill="none" stroke={S} strokeWidth="7.5" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="url(#ma-marine)" strokeWidth="4" />
          <circle cx="32" cy="32" r="6" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
        </g>
      );
    case 8: // Скарб Нептуна
    default:
      return (
        <g>
          <GroundShadow rx={22} cy={56} />
          <rect x="12" y="29" width="40" height="24" rx="6" fill="url(#ma-marine)" stroke={S} strokeWidth="2.6" />
          <path d="M12 31 L18 19 H46 L52 31 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 23 V7 M24 19 V11 M40 19 V11 M24 19 Q32 23 40 19" stroke="url(#ma-gold)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="40" r="6.5" fill="#DBEAFE" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="40" r="3.2" fill="url(#ma-marine)" />
        </g>
      );
  }
}

function renderPotions(level: number) {
  switch (level) {
    case 1: // Чарівна травинка
      return (
        <g>
          <GroundShadow rx={14} cy={54} />
          <path d="M32 52 V24" stroke="#365314" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 42 C18 40 14 28 21 23 C27 25 32 34 32 42 Z" fill="url(#ma-lime)" stroke={S} strokeWidth="2.3" />
          <path d="M32 34 C46 32 50 20 43 15 C37 17 32 26 32 34 Z" fill="url(#ma-lime)" stroke={S} strokeWidth="2.3" />
          <circle cx="32" cy="18" r="4.5" fill="#ECFCCB" stroke={S} strokeWidth="1.8" />
        </g>
      );
    case 2: // Колба з росою
      return (
        <g>
          <GroundShadow rx={15} cy={54} />
          <rect x="26" y="10" width="12" height="7" rx="2" fill="url(#ma-wood)" stroke={S} strokeWidth="2" />
          <path d="M25 16 H39 L40 26 C46 31 48 44 41 51 C37 54 27 54 23 51 C16 44 18 31 24 26 Z" fill="#F4FEE0" stroke={S} strokeWidth="2.5" />
          <path d="M20 40 C26 36 38 43 44 39 C45 45 42 50 32 52 C22 50 19 45 20 40 Z" fill="url(#ma-lime)" />
          <ellipse cx="25" cy="34" rx="2.4" ry="5" fill="#FFFFFF" opacity="0.7" />
        </g>
      );
    case 3: // Маленьке зілля
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <rect x="26" y="9" width="12" height="7" rx="2" fill="url(#ma-wood)" stroke={S} strokeWidth="2" />
          <rect x="23" y="15" width="18" height="5" rx="2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="37" r="17" fill="#F4FEE0" stroke={S} strokeWidth="2.6" />
          <path d="M16.5 34 Q24 30 32 35 T47.5 34 A15.5 15.5 0 1 1 16.5 34 Z" fill="url(#ma-lime)" />
          <circle cx="27" cy="40" r="2.6" fill="#FFFFFF" opacity="0.75" />
          <circle cx="37" cy="44" r="2" fill="#FFFFFF" opacity="0.6" />
        </g>
      );
    case 4: // Світлячок у банці
      return (
        <g>
          <GroundShadow rx={17} cy={55} />
          <rect x="21" y="11" width="22" height="7" rx="2.5" fill="url(#ma-brass)" stroke={S} strokeWidth="2.2" />
          <rect x="17" y="18" width="30" height="35" rx="9" fill="#ECFCCB" stroke={S} strokeWidth="2.6" />
          <circle cx="32" cy="36" r="10" fill="url(#ma-lime)" opacity="0.65" />
          <circle cx="32" cy="36" r="5" fill="#FEF08A" stroke="#365314" strokeWidth="1.5" />
          <ellipse cx="23" cy="28" rx="2.5" ry="7" fill="#FFFFFF" opacity="0.7" />
        </g>
      );
    case 5: // Книга заклять
      return (
        <g>
          <GroundShadow rx={21} cy={54} />
          <rect x="13" y="11" width="38" height="43" rx="5" fill="url(#ma-lime)" stroke={S} strokeWidth="2.6" />
          <rect x="13" y="11" width="8" height="43" rx="3" fill="#365314" stroke={S} strokeWidth="2" />
          <circle cx="35" cy="32" r="9" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
          <path d="M35 26 C31 31 31 35 35 38 C39 35 39 31 35 26 Z" fill="#ECFCCB" />
        </g>
      );
    case 6: // Кристал мани
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <polygon points="32,7 48,26 40,54 24,54 16,26" fill="url(#ma-lime)" stroke={S} strokeWidth="2.7" strokeLinejoin="round" />
          <polygon points="32,7 40,26 32,54 24,26" fill="#D9F99D" opacity="0.72" />
          <line x1="22" y1="22" x2="31" y2="11" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    case 7: // Чарівний еліксир
      return (
        <g>
          <GroundShadow rx={20} cy={55} />
          <polygon points="27,8 37,8 39,20 52,51 12,51 25,20" fill="#F4FEE0" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="22,30 42,30 50,49 14,49" fill="url(#ma-lime)" />
          <rect x="24" y="8" width="16" height="5" rx="2" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
          <circle cx="29" cy="40" r="3" fill="#FFFFFF" opacity="0.75" />
          <circle cx="38" cy="44" r="2.2" fill="#FFFFFF" opacity="0.65" />
        </g>
      );
    case 8: // Філософський камінь
    default:
      return (
        <g>
          <GroundShadow rx={20} cy={55} />
          <circle cx="32" cy="31" r="23" fill="#D9F99D" opacity="0.65" />
          <polygon points="32,8 52,22 45,48 19,48 12,22" fill="url(#ma-gold)" stroke={S} strokeWidth="2.7" strokeLinejoin="round" />
          <polygon points="32,14 45,25 39,43 25,43 19,25" fill="url(#ma-lime)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="32,17 38,26 32,33 26,26" fill="#FFFFFF" opacity="0.72" />
        </g>
      );
  }
}

function renderAstronomy(level: number) {
  switch (level) {
    case 1: // Зоряний пил
      return (
        <g>
          <GroundShadow rx={16} cy={52} />
          <TwinkleStar x={24} y={24} r={7.5} fill="url(#ma-indigo)" stroke={S} />
          <TwinkleStar x={43} y={32} r={6} fill="#A5B4FC" stroke={S} />
          <TwinkleStar x={30} y={44} r={5.2} fill="#E0E7FF" stroke={S} />
          <circle cx="42" cy="18" r="2.6" fill="#FFE96A" stroke={S} strokeWidth="1.2" />
        </g>
      );
    case 2: // Метеорит
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <path d="M12 12 L28 28" stroke="#A5B4FC" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          <path d="M18 10 L33 25" stroke="#E0E7FF" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="37" cy="36" r="15.5" fill="url(#ma-indigo)" stroke={S} strokeWidth="2.6" />
          <circle cx="32" cy="32" r="3.4" fill="#312E81" opacity="0.5" />
          <circle cx="42" cy="40" r="2.6" fill="#312E81" opacity="0.5" />
        </g>
      );
    case 3: // Сузір’я
      return (
        <g>
          <GroundShadow rx={20} cy={53} />
          <path d="M14 42 L26 24 L38 30 L50 14" stroke="url(#ma-indigo)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M26 24 L36 46" stroke="url(#ma-indigo)" strokeWidth="3" fill="none" strokeLinecap="round" />
          <TwinkleStar x={14} y={42} r={5} fill="#FFE96A" stroke={S} />
          <TwinkleStar x={26} y={24} r={5.8} fill="#FFFFFF" stroke={S} />
          <TwinkleStar x={38} y={30} r={4.8} fill="#C7D2FE" stroke={S} />
          <TwinkleStar x={50} y={14} r={6} fill="#FFE96A" stroke={S} />
          <TwinkleStar x={36} y={46} r={4.6} fill="#FFFFFF" stroke={S} />
        </g>
      );
    case 4: // Серп місяця
      return (
        <g>
          <GroundShadow rx={16} cy={54} />
          <path d="M40 12 A20 20 0 1 0 40 52 A15 15 0 1 1 40 12 Z" fill="url(#ma-indigo)" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <TwinkleStar x={43} y={24} r={4.8} fill="#FFE96A" stroke={S} />
          <circle cx="24" cy="24" r="2.2" fill="#FFFFFF" opacity="0.6" />
        </g>
      );
    case 5: // Планета з кільцем
      return (
        <g>
          <GroundShadow rx={22} cy={54} />
          <ellipse cx="32" cy="33" rx="26" ry="7.5" transform="rotate(-18 32 33)" fill="none" stroke={S} strokeWidth="6.5" />
          <ellipse cx="32" cy="33" rx="26" ry="7.5" transform="rotate(-18 32 33)" fill="none" stroke="#C7D2FE" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="15.5" fill="url(#ma-indigo)" stroke={S} strokeWidth="2.5" />
          <path d="M18 38 C24 34 40 31 46 27" stroke="#A5B4FC" strokeWidth="3" fill="none" opacity="0.6" />
          <path d="M10 40 A26 7.5 -18 0 0 54 26" fill="none" stroke="#FFE96A" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 6: // Космічна ракета
      return (
        <g>
          <GroundShadow rx={17} cy={55} />
          <path d="M26 44 L32 56 L38 44 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
          <path d="M22 36 L14 46 L23 45 Z M42 36 L50 46 L41 45 Z" fill="url(#ma-indigo)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 7 C43 17 44 35 41 45 H23 C20 35 21 17 32 7 Z" fill="#EEF2FF" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 19 Q32 13 40 19 L32 7 Z" fill="url(#ma-indigo)" />
          <circle cx="32" cy="28" r="5.8" fill="url(#ma-indigo)" stroke={S} strokeWidth="2" />
          <circle cx="30" cy="26" r="1.8" fill="#FFFFFF" opacity="0.85" />
        </g>
      );
    case 7: // Обсерваторія
      return (
        <g>
          <GroundShadow rx={22} cy={55} />
          <rect x="14" y="31" width="36" height="22" rx="4" fill="#E0E7FF" stroke={S} strokeWidth="2.5" />
          <path d="M12 31 C12 14 21 9 32 9 C43 9 52 14 52 31 Z" fill="url(#ma-indigo)" stroke={S} strokeWidth="2.7" />
          <line x1="36" y1="18" x2="50" y2="9" stroke="url(#ma-gold)" strokeWidth="5" strokeLinecap="round" />
          <rect x="27" y="40" width="10" height="13" rx="3" fill="url(#ma-indigo)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 8: // Галактична сфера
    default:
      return (
        <g>
          <GroundShadow rx={22} cy={55} />
          <circle cx="32" cy="31" r="23" fill="#C7D2FE" opacity="0.7" />
          <circle cx="32" cy="31" r="18" fill="url(#ma-indigo)" stroke={S} strokeWidth="2.7" />
          <ellipse cx="32" cy="31" rx="22" ry="7" transform="rotate(-24 32 31)" fill="none" stroke="url(#ma-gold)" strokeWidth="3.2" />
          <ellipse cx="32" cy="31" rx="14" ry="5" transform="rotate(28 32 31)" fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.8" />
          <TwinkleStar x={32} y={31} r={6.5} fill="#FFE96A" stroke={S} />
        </g>
      );
  }
}

function renderJewelry(level: number) {
  switch (level) {
    case 1: // Самоцвіт
      return (
        <g>
          <GroundShadow rx={16} cy={52} />
          <polygon points="20,21 44,21 52,32 32,53 12,32" fill="url(#ma-magenta)" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="20,21 44,21 32,32" fill="#FFFFFF" opacity="0.55" />
          <line x1="12" y1="32" x2="52" y2="32" stroke="#FAE8FF" strokeWidth="1.8" />
        </g>
      );
    case 2: // Брошка
      return (
        <g>
          <GroundShadow rx={17} cy={53} />
          <ellipse cx="32" cy="32" rx="17" ry="20" fill="url(#ma-gold)" stroke={S} strokeWidth="2.6" />
          <ellipse cx="32" cy="32" rx="11.5" ry="14" fill="url(#ma-magenta)" stroke={S} strokeWidth="2" />
          <ellipse cx="28" cy="25" rx="3.2" ry="5" fill="#FFFFFF" opacity="0.55" transform="rotate(14 28 25)" />
        </g>
      );
    case 3: // Срібна каблучка
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <circle cx="32" cy="36" r="15" fill="none" stroke={S} strokeWidth="8.5" />
          <circle cx="32" cy="36" r="15" fill="none" stroke="url(#ma-steel)" strokeWidth="4.8" />
          <polygon points="25,13 39,13 43,21 32,27 21,21" fill="url(#ma-magenta)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <polygon points="27,15 34,15 31,20" fill="#FFFFFF" opacity="0.65" />
        </g>
      );
    case 4: // Сережки
      return (
        <g>
          <GroundShadow rx={20} cy={54} />
          <circle cx="22" cy="18" r="5" fill="none" stroke="url(#ma-gold)" strokeWidth="2.6" />
          <circle cx="42" cy="18" r="5" fill="none" stroke="url(#ma-gold)" strokeWidth="2.6" />
          <path d="M22 23 C14 34 14 48 22 50 C30 48 30 34 22 23 Z" fill="url(#ma-magenta)" stroke={S} strokeWidth="2.4" />
          <path d="M42 23 C34 34 34 48 42 50 C50 48 50 34 42 23 Z" fill="url(#ma-magenta)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="19" cy="36" rx="2" ry="4" fill="#FFFFFF" opacity="0.6" />
          <ellipse cx="39" cy="36" rx="2" ry="4" fill="#FFFFFF" opacity="0.6" />
        </g>
      );
    case 5: // Аметистовий кулон
      return (
        <g>
          <GroundShadow rx={18} cy={54} />
          <path d="M16 11 C16 25 22 30 32 30 C42 30 48 25 48 11" fill="none" stroke="url(#ma-gold)" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="32,26 45,38 32,54 19,38" fill="url(#ma-magenta)" stroke={S} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="32,30 38,38 32,48 26,38" fill="#FAE8FF" opacity="0.58" />
        </g>
      );
    case 6: // Діадема
      return (
        <g>
          <GroundShadow rx={22} cy={52} />
          <path d="M10 42 C14 26 24 22 32 14 C40 22 50 26 54 42 C42 38 22 38 10 42 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="24" r="5" fill="url(#ma-magenta)" stroke={S} strokeWidth="1.8" />
          <circle cx="20" cy="34" r="3.4" fill="url(#ma-magenta)" stroke={S} strokeWidth="1.4" />
          <circle cx="44" cy="34" r="3.4" fill="url(#ma-magenta)" stroke={S} strokeWidth="1.4" />
        </g>
      );
    case 7: // Золоте кольє
      return (
        <g>
          <GroundShadow rx={22} cy={54} />
          <path d="M10 14 C10 38 20 45 32 45 C44 45 54 38 54 14" fill="none" stroke={S} strokeWidth="7.5" strokeLinecap="round" />
          <path d="M10 14 C10 38 20 45 32 45 C44 45 54 38 54 14" fill="none" stroke="url(#ma-gold)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="19" cy="36" r="4.8" fill="url(#ma-magenta)" stroke={S} strokeWidth="1.8" />
          <circle cx="45" cy="36" r="4.8" fill="url(#ma-magenta)" stroke={S} strokeWidth="1.8" />
          <polygon points="32,37 39,46 32,56 25,46" fill="url(#ma-magenta)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      );
    case 8: // Королівська корона
    default:
      return (
        <g>
          <GroundShadow rx={23} cy={55} />
          <circle cx="32" cy="30" r="24" fill="#F5D0FE" opacity="0.7" />
          <path d="M10 47 L6 19 L21 29 L32 10 L43 29 L58 19 L54 47 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.7" strokeLinejoin="round" />
          <rect x="10" y="42" width="44" height="9" rx="3" fill="url(#ma-brass)" stroke={S} strokeWidth="2.3" />
          <circle cx="32" cy="34" r="5.5" fill="url(#ma-magenta)" stroke={S} strokeWidth="2" />
          <circle cx="18" cy="37" r="3.4" fill="url(#ma-magenta)" stroke={S} strokeWidth="1.5" />
          <circle cx="46" cy="37" r="3.4" fill="url(#ma-magenta)" stroke={S} strokeWidth="1.5" />
          <circle cx="32" cy="9" r="3.2" fill="#FAE8FF" stroke={S} strokeWidth="1.5" />
        </g>
      );
  }
}

function renderChainItem(chainId: ChainId, level: number) {
  switch (chainId) {
    case 'bakery':
      return renderBakery(level);
    case 'garden':
      return renderGarden(level);
    case 'tools':
      return renderTools(level);
    case 'coffee':
      return renderCoffee(level);
    case 'football':
      return renderFootball(level);
    case 'tech':
      return renderTech(level);
    case 'dolls':
      return renderDolls(level);
    case 'art':
      return renderArt(level);
    case 'music':
      return renderMusic(level);
    case 'picnic':
      return renderPicnic(level);
    case 'camping':
      return renderCamping(level);
    case 'marine':
      return renderMarine(level);
    case 'potions':
      return renderPotions(level);
    case 'astronomy':
      return renderAstronomy(level);
    case 'jewelry':
      return renderJewelry(level);
    default:
      return renderPenguins(level);
  }
}

export function ItemArtwork({ kind, chainId, level, className = 'w-full h-full' }: ItemArtworkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <SharedDefs />
      {kind === 'generator' ? (
        <g strokeLinecap="round" strokeLinejoin="round">
          {renderGenerator(chainId)}
        </g>
      ) : kind === 'genPart' ? (
        <g strokeLinecap="round" strokeLinejoin="round">
          {renderGenPart(chainId, level)}
        </g>
      ) : kind === 'bonus' ? (
        <g strokeLinecap="round" strokeLinejoin="round">
          {renderBonus(chainId, level)}
        </g>
      ) : (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ItemStyleBackdrop chainId={chainId} level={level} />
          <g transform={level >= 2 ? 'translate(32 32.5) scale(0.88) translate(-32 -32)' : undefined}>
            {renderChainItem(chainId, level)}
          </g>
          <ItemTierSparkles chainId={chainId} level={level} />
        </g>
      )}
    </svg>
  );
}
