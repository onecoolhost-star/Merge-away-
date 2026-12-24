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

      {/* Glossy top-left sheen */}
      <linearGradient id="ma-gloss" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>

      {/* Rich 3D material gradients */}
      <linearGradient id="ma-gold" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFE98A" />
        <stop offset="50%" stopColor="#F9BC2B" />
        <stop offset="100%" stopColor="#D48413" />
      </linearGradient>
      <linearGradient id="ma-crust" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F9C97E" />
        <stop offset="55%" stopColor="#E3973F" />
        <stop offset="100%" stopColor="#B3651C" />
      </linearGradient>
      <linearGradient id="ma-cream" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor="#F7EFE0" />
        <stop offset="100%" stopColor="#DFCFAF" />
      </linearGradient>
      <linearGradient id="ma-pink" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFB8CE" />
        <stop offset="55%" stopColor="#EE6E98" />
        <stop offset="100%" stopColor="#C13C6B" />
      </linearGradient>
      <linearGradient id="ma-red" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF888F" />
        <stop offset="55%" stopColor="#DE4652" />
        <stop offset="100%" stopColor="#A62533" />
      </linearGradient>
      <linearGradient id="ma-green" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#86E3A0" />
        <stop offset="55%" stopColor="#3AA862" />
        <stop offset="100%" stopColor="#1E7341" />
      </linearGradient>
      <linearGradient id="ma-blue" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#92D1FA" />
        <stop offset="55%" stopColor="#398AD1" />
        <stop offset="100%" stopColor="#1F5991" />
      </linearGradient>
      <linearGradient id="ma-ice" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ECFBFF" />
        <stop offset="50%" stopColor="#9ADFF5" />
        <stop offset="100%" stopColor="#4CB3D6" />
      </linearGradient>
      <linearGradient id="ma-wood" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#C98F5B" />
        <stop offset="60%" stopColor="#9E6536" />
        <stop offset="100%" stopColor="#6D401E" />
      </linearGradient>
      <linearGradient id="ma-steel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EDF2F7" />
        <stop offset="50%" stopColor="#B6C3D1" />
        <stop offset="100%" stopColor="#6D7C8E" />
      </linearGradient>
      <linearGradient id="ma-slate" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4F5D6B" />
        <stop offset="60%" stopColor="#2E3842" />
        <stop offset="100%" stopColor="#1A2129" />
      </linearGradient>
      <linearGradient id="ma-coffee" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#A66A46" />
        <stop offset="60%" stopColor="#6E3F24" />
        <stop offset="100%" stopColor="#422211" />
      </linearGradient>
      <linearGradient id="ma-purple" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#D6A6F0" />
        <stop offset="55%" stopColor="#9D5EB8" />
        <stop offset="100%" stopColor="#6B3782" />
      </linearGradient>
      {/* Generator-specific glossy material gradients */}
      <linearGradient id="ma-brass" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF0A8" />
        <stop offset="45%" stopColor="#F5BA36" />
        <stop offset="100%" stopColor="#A9640E" />
      </linearGradient>
      <linearGradient id="ma-wicker" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F2BF72" />
        <stop offset="50%" stopColor="#CF8A3E" />
        <stop offset="100%" stopColor="#8C5119" />
      </linearGradient>
      <linearGradient id="ma-copper" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E69E73" />
        <stop offset="45%" stopColor="#B8643A" />
        <stop offset="100%" stopColor="#693118" />
      </linearGradient>
      <linearGradient id="ma-screen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E6FBFF" />
        <stop offset="50%" stopColor="#5ECAF2" />
        <stop offset="100%" stopColor="#1E78B5" />
      </linearGradient>
      <linearGradient id="ma-ice-deep" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#9CE6FA" />
        <stop offset="55%" stopColor="#43A4CC" />
        <stop offset="100%" stopColor="#1E668A" />
      </linearGradient>
      <linearGradient id="ma-emerald" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7DE8A3" />
        <stop offset="50%" stopColor="#289E59" />
        <stop offset="100%" stopColor="#126133" />
      </linearGradient>
      <radialGradient id="ma-inner-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF7C2" stopOpacity="0.95" />
        <stop offset="65%" stopColor="#FFD257" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ma-glow-bakery" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFE1A3" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#D9822B" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-garden" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#9EF2BC" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#1F8A4F" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-tools" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFD3C2" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#C93B47" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-coffee" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#F0C7A1" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#7A4223" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-football" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#94EDB8" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#187846" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-tech" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#A6E4FF" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#1E6AA8" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-dolls" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#FFC7E0" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#BF3D71" stopOpacity="0.0" />
      </radialGradient>
      <radialGradient id="ma-glow-penguins" cx="50%" cy="45%" r="52%">
        <stop offset="0%" stopColor="#C2F6FF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#1E7B9E" stopOpacity="0.0" />
      </radialGradient>
    </defs>
  );
}

function GroundShadow({ ry = 6, cy = 54, rx = 20 }: { rx?: number; ry?: number; cy?: number }) {
  return <ellipse cx="32" cy={cy} rx={rx} ry={ry} fill="url(#ma-shadow)" />;
}

const PEDESTAL_COLORS: Partial<Record<ChainId, { ring: string; base: string; top: string }>> = {
  bakery: { ring: '#9E5A1E', base: '#D98E38', top: '#FFF0C9' },
  garden: { ring: '#1F6B40', base: '#3DA166', top: '#D9F7E4' },
  tools: { ring: '#8F2933', base: '#CF4E58', top: '#FFE0E2' },
  coffee: { ring: '#572D17', base: '#965A38', top: '#F5E1D0' },
  football: { ring: '#145C36', base: '#2F945B', top: '#D5F7E3' },
  tech: { ring: '#184A78', base: '#3483C4', top: '#D4ECFF' },
  dolls: { ring: '#912D54', base: '#DB638F', top: '#FFE0EC' },
  penguins: { ring: '#185A78', base: '#3BA3CC', top: '#DDF6FF' },
};

function GeneratorPedestal({ chainId }: { chainId: ChainId }) {
  const glowId = `url(#ma-glow-${chainId})`;
  const c = PEDESTAL_COLORS[chainId] ?? { ring: '#7A542F', base: '#C99658', top: '#FFF2D6' };
  return (
    <g>
      <circle cx="32" cy="34" r="31" fill={glowId} />
      {/* 3D chunky badge base */}
      <ellipse cx="32" cy="54.5" rx="25" ry="7.2" fill={c.ring} opacity="0.5" />
      <ellipse cx="32" cy="52" rx="23.5" ry="6.2" fill={c.base} stroke={c.ring} strokeWidth="1.4" />
      <ellipse cx="32" cy="50.5" rx="21" ry="4.5" fill={c.top} opacity="0.65" />
      {/* Tiny top-right star glint marking every spawner */}
      <path
        d="M52 9 L53.3 12.2 L56.5 13.5 L53.3 14.8 L52 18 L50.7 14.8 L47.5 13.5 L50.7 12.2 Z"
        fill="#FFF9DB"
        stroke="#C98A1A"
        strokeWidth="0.9"
      />
    </g>
  );
}

function renderGenerator(chainId: ChainId) {
  switch (chainId) {
    case 'bakery': // Кошик пекаря
      return (
        <g>
          <GeneratorPedestal chainId="bakery" />
          {/* Curved wicker handle with dark outline & highlight */}
          <path d="M15 31 C15 8 49 8 49 31" fill="none" stroke={S} strokeWidth="7.8" strokeLinecap="round" />
          <path d="M15 31 C15 8 49 8 49 31" fill="none" stroke="url(#ma-wicker)" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M18.5 23 C22 13 31 10.5 39 13" fill="none" stroke="#FFF2D1" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          {/* Golden baguette + plump croissant peeking out */}
          <ellipse cx="23.5" cy="26" rx="7" ry="12" transform="rotate(-22 23.5 26)" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" />
          <path d="M19 22 L25 24 M20 27.5 L26 29.5" stroke="#8C4B12" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M18.5 20 C20 17.5 23 16 25 16.5" stroke="#FFF5D9" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
          <ellipse cx="40.5" cy="26" rx="7.5" ry="10.5" transform="rotate(16 40.5 26)" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
          <path d="M36 22.5 L42.5 24.5 M37 27.5 L43 29.5" stroke="#9C5714" strokeWidth="1.8" strokeLinecap="round" />
          {/* Strawberry pastry peeking center */}
          <circle cx="32" cy="25" r="6.2" fill="url(#ma-cream)" stroke={S} strokeWidth="1.8" />
          <circle cx="32" cy="20.5" r="3.4" fill="url(#ma-red)" stroke={S} strokeWidth="1.5" />
          {/* Braided 3D basket body */}
          <path d="M9.5 30 H54.5 L48.5 52 C47.3 54.5 45.2 55.5 42.5 55.5 H21.5 C18.8 55.5 16.7 54.5 15.5 52 Z" fill="url(#ma-wicker)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Woven horizontal & vertical shadow lines */}
          <path d="M12.5 37.5 H51.5 M14 43.5 H50 M16 49.5 H48" stroke="#6E3B10" strokeWidth="1.8" opacity="0.58" />
          <path d="M21 34 L23 54 M28.5 34 L29 55 M35.5 34 L35 55 M43 34 L41 54" stroke="#F7D494" strokeWidth="1.3" opacity="0.55" />
          {/* Thick braided basket rim */}
          <rect x="7.5" y="27.5" width="49" height="8" rx="4" fill="url(#ma-crust)" stroke={S} strokeWidth="2.3" />
          <path d="M13 30 H41" stroke="url(#ma-gloss)" strokeWidth="2.6" strokeLinecap="round" />
          {/* Berry gingham cloth draped with white trim */}
          <path d="M19 29 H45 L42.5 41.5 L36.5 38 L32 42 L27.5 38 L21.5 41.5 Z" fill="url(#ma-red)" stroke={S} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M23 30.5 V38.5 M32 30.5 V40 M41 30.5 V38.5" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.48" />
          {/* Brass rivets on handle sides */}
          <circle cx="14.5" cy="31.5" r="2.2" fill="url(#ma-brass)" stroke={S} strokeWidth="1.2" />
          <circle cx="49.5" cy="31.5" r="2.2" fill="url(#ma-brass)" stroke={S} strokeWidth="1.2" />
        </g>
      );
    case 'garden': // Садовий ящик
      return (
        <g>
          <GeneratorPedestal chainId="garden" />
          {/* Lush layered botanical leaves & blooming flowers */}
          <path d="M17 29 C9 20 13 9 23 15 C22 7 32 9 30 23 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M36 29 C34 14 45 9 47 20 C54 16 54 27 42 29 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.1" strokeLinejoin="round" />
          {/* Pink tulip left */}
          <path d="M17.5 18.5 C16.5 25 21 27.5 24 27.5 C27 27.5 29 24.5 28.5 19 L25 21.5 L23 15 L20.5 21 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Golden sunflower center-top */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse key={deg} cx="35" cy="10.5" rx="2.7" ry="4.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.1" transform={`rotate(${deg} 35 16)`} />
          ))}
          <circle cx="35" cy="16" r="4.8" fill="url(#ma-coffee)" stroke={S} strokeWidth="1.7" />
          {/* Tiny daisy right */}
          <circle cx="46" cy="23.5" r="4.2" fill="url(#ma-cream)" stroke={S} strokeWidth="1.5" />
          <circle cx="46" cy="23.5" r="1.8" fill="url(#ma-gold)" />
          {/* Beveled cedar crate body */}
          <rect x="9.5" y="29" width="45" height="25.5" rx="4.5" fill="url(#ma-wood)" stroke={S} strokeWidth="2.4" />
          <line x1="10" y1="37.5" x2="54" y2="37.5" stroke="#4D2A12" strokeWidth="2" />
          <line x1="10" y1="46" x2="54" y2="46" stroke="#4D2A12" strokeWidth="2" />
          {/* Iron corner brackets with brass rivets */}
          <rect x="9.5" y="29" width="6.5" height="25.5" rx="2.5" fill="url(#ma-slate)" opacity="0.28" />
          <rect x="48" y="29" width="6.5" height="25.5" rx="2.5" fill="url(#ma-slate)" opacity="0.28" />
          <circle cx="13" cy="33.5" r="1.6" fill="url(#ma-brass)" stroke={S} strokeWidth="0.9" />
          <circle cx="51" cy="33.5" r="1.6" fill="url(#ma-brass)" stroke={S} strokeWidth="0.9" />
          <circle cx="13" cy="50" r="1.6" fill="url(#ma-brass)" stroke={S} strokeWidth="0.9" />
          <circle cx="51" cy="50" r="1.6" fill="url(#ma-brass)" stroke={S} strokeWidth="0.9" />
          {/* Top thick crate lip */}
          <rect x="7.5" y="25.5" width="49" height="7" rx="3.2" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" />
          <path d="M12 27.8 H39" stroke="url(#ma-gloss)" strokeWidth="2.2" strokeLinecap="round" />
          {/* Medallion emblem */}
          <circle cx="32" cy="42" r="7.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <path d="M32 46.5 V39 M32 42 C28 41 28 37.5 32 39.5 M32 41 C36 40 36 36.5 32 38.5" stroke="#1E7D48" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'tools': // Скринька майстра
      return (
        <g>
          <GeneratorPedestal chainId="tools" />
          {/* Steel handle arching up */}
          <path d="M21 20 V12.5 C21 9.5 23.5 8.5 26.5 8.5 H37.5 C40.5 8.5 43 9.5 43 12.5 V20" fill="none" stroke={S} strokeWidth="7.5" strokeLinecap="round" />
          <path d="M21 20 V12.5 C21 9.5 23.5 8.5 26.5 8.5 H37.5 C40.5 8.5 43 9.5 43 12.5 V20" fill="none" stroke="url(#ma-steel)" strokeWidth="4" strokeLinecap="round" />
          {/* Tools peeking from open glowing seam */}
          <rect x="17" y="14" width="5.5" height="12" rx="1.5" transform="rotate(-18 19 20)" fill="url(#ma-steel)" stroke={S} strokeWidth="1.7" />
          <rect x="41" y="13.5" width="5.5" height="12" rx="1.5" transform="rotate(20 43 20)" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" />
          {/* Slanted crimson lid */}
          <path d="M8.5 28 L14 17.5 H50 L55.5 28 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M16 20.5 H41" stroke="url(#ma-gloss)" strokeWidth="2.8" strokeLinecap="round" />
          {/* Heavy ribbed base box */}
          <rect x="8.5" y="28" width="47" height="26.5" rx="4.5" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" />
          <rect x="12.5" y="34" width="39" height="4.2" rx="2" fill="#FFFFFF" opacity="0.22" />
          <rect x="12.5" y="44" width="39" height="4" rx="2" fill="#59121B" opacity="0.32" />
          {/* Brushed steel corner bumpers */}
          <rect x="8.5" y="28" width="5.5" height="26.5" rx="2" fill="url(#ma-steel)" stroke={S} strokeWidth="1.4" opacity="0.88" />
          <rect x="50" y="28" width="5.5" height="26.5" rx="2" fill="url(#ma-steel)" stroke={S} strokeWidth="1.4" opacity="0.88" />
          {/* Chunky brass double latch */}
          <rect x="25.5" y="25" width="13" height="12.5" rx="3" fill="url(#ma-brass)" stroke={S} strokeWidth="2.2" />
          <rect x="29.5" y="29" width="5" height="5" rx="1.2" fill={S} />
          <path d="M27.5 27 H36.5" stroke="#FFF9D6" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        </g>
      );
    case 'coffee': // Кавоварка
      return (
        <g>
          <GeneratorPedestal chainId="coffee" />
          {/* Steam curls rising from top */}
          <path d="M23 9 C21 6.5 24 4.5 22.5 2.5 M42 8 C44 5.5 41 3.5 42.5 1.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.85" />
          {/* Copper & espresso body */}
          <rect x="12" y="10" width="40" height="42.5" rx="6.5" fill="url(#ma-copper)" stroke={S} strokeWidth="2.4" />
          <rect x="15" y="13.5" width="34" height="12.5" rx="3.5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" />
          {/* Brass pressure dial + glowing power LED */}
          <circle cx="32" cy="19.8" r="5" fill="#FFFFFF" stroke={S} strokeWidth="1.8" />
          <line x1="32" y1="19.8" x2="35" y2="17" stroke="#DE4652" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="21" cy="19.8" r="2.6" fill="#2DD47E" stroke={S} strokeWidth="1.2" />
          <circle cx="43" cy="19.8" r="2.6" fill="url(#ma-brass)" stroke={S} strokeWidth="1.2" />
          {/* Recessed dark brew chamber */}
          <rect x="17" y="29" width="30" height="20.5" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          {/* Chrome grouphead + portafilter handle */}
          <rect x="26" y="27.5" width="12" height="5.5" rx="1.8" fill="url(#ma-steel)" stroke={S} strokeWidth="1.7" />
          <path d="M38 30.2 L54 33" stroke={S} strokeWidth="5" strokeLinecap="round" />
          <path d="M38 30.2 L53 32.8" stroke="#8C5129" strokeWidth="2.2" strokeLinecap="round" />
          {/* Pouring golden espresso stream */}
          <line x1="30.5" y1="33" x2="30.5" y2="39" stroke="#D9984C" strokeWidth="2.1" strokeLinecap="round" />
          <line x1="33.5" y1="33" x2="33.5" y2="39" stroke="#8F4E20" strokeWidth="1.9" strokeLinecap="round" />
          {/* Glossy porcelain cup */}
          <path d="M23.5 39 H40.5 L38 49 H26 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="32" cy="39" rx="8.5" ry="2.4" fill="url(#ma-coffee)" stroke={S} strokeWidth="1.4" />
          {/* Slotted chrome drip tray */}
          <rect x="9.5" y="49.5" width="45" height="6.5" rx="3.2" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
          <path d="M16 12 H39" stroke="url(#ma-gloss)" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'football': // Спортивна сумка
      return (
        <g>
          <GeneratorPedestal chainId="football" />
          {/* Thick padded arched duffel handles */}
          <path d="M20 22 C20 9.5 44 9.5 44 22" fill="none" stroke={S} strokeWidth="7.2" strokeLinecap="round" />
          <path d="M20 22 C20 9.5 44 9.5 44 22" fill="none" stroke="url(#ma-slate)" strokeWidth="4" strokeLinecap="round" />
          {/* Grip pad at top of handle */}
          <rect x="26.5" y="10" width="11" height="5" rx="2.5" fill="url(#ma-brass)" stroke={S} strokeWidth="1.6" />
          {/* Plump emerald gym bag body */}
          <path d="M9 26.5 C9 21 14 19 19 19 H45 C50 19 55 21 55 26.5 V48 C55 52.5 51 55 46 55 H18 C13 55 9 52.5 9 48 Z" fill="url(#ma-emerald)" stroke={S} strokeWidth="2.4" />
          {/* Side pocket caps */}
          <path d="M9 27 C13 27 14 31 14 37 C14 43 13 48 9 48" fill="#135931" opacity="0.45" />
          <path d="M55 27 C51 27 50 31 50 37 C50 43 51 48 55 48" fill="#135931" opacity="0.45" />
          {/* Varsity stripes + zipper track */}
          <rect x="9.8" y="27.5" width="44.4" height="5.5" fill="url(#ma-cream)" stroke={S} strokeWidth="1.3" />
          <rect x="9.8" y="30" width="44.4" height="1.6" fill="url(#ma-gold)" />
          <path d="M19 19 V54.5 M45 19 V54.5" stroke={S} strokeWidth="2.2" opacity="0.55" />
          {/* Glossy soccer ball emblem front-and-center */}
          <circle cx="32" cy="40.5" r="11.5" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" />
          <polygon points="32,32.5 37.5,36.4 35.4,42.8 28.6,42.8 26.5,36.4" fill="#212B36" />
          <path d="M32 32.5 V29 M37.5 36.4 L42 35 M35.4 42.8 L39 47 M28.6 42.8 L25 47 M26.5 36.4 L22 35" stroke="#212B36" strokeWidth="1.8" />
          <ellipse cx="27" cy="34.5" rx="3.5" ry="1.8" fill="#FFFFFF" opacity="0.72" transform="rotate(-28 27 34.5)" />
          <path d="M15 22.5 H36" stroke="url(#ma-gloss)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'tech': // Коробка гаджетів
      return (
        <g>
          <GeneratorPedestal chainId="tech" />
          {/* Signal antenna peeking from top */}
          <line x1="44" y1="15" x2="48.5" y2="6.5" stroke={S} strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="15" x2="48.5" y2="6.5" stroke="url(#ma-steel)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="48.8" cy="6.2" r="2.8" fill="#4CE8FF" stroke={S} strokeWidth="1.4" />
          {/* Angled titanium-blue lid */}
          <path d="M8.5 25 L16.5 13 H47.5 L55.5 25 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M17 16 H42" stroke="url(#ma-gloss)" strokeWidth="2.8" strokeLinecap="round" />
          {/* Main beveled gadget box */}
          <rect x="8.5" y="25" width="47" height="29.5" rx="5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.4" />
          {/* Glowing cyan LED strip */}
          <rect x="11" y="26.5" width="42" height="3.2" rx="1.6" fill="#7BF2FF" opacity="0.9" />
          {/* Corner brushed metal bumpers */}
          <rect x="8.5" y="25" width="5" height="29.5" rx="2" fill="url(#ma-steel)" opacity="0.45" />
          <rect x="50.5" y="25" width="5" height="29.5" rx="2" fill="url(#ma-steel)" opacity="0.45" />
          {/* Recessed dark bezel + glossy bright screen */}
          <rect x="17" y="32" width="30" height="18" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.1" />
          <rect x="19.5" y="34.5" width="25" height="13" rx="2" fill="url(#ma-screen)" />
          <path d="M22.5 44 L27.5 39 L31.5 42.5 L38.5 36.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="38.5" cy="36.5" r="2" fill="#FFF8B8" />
          {/* Diagonal screen shine */}
          <path d="M22 35.5 H31 L25 46 H20 Z" fill="#FFFFFF" opacity="0.28" />
          {/* Power LEDs */}
          <circle cx="13.2" cy="41.5" r="2.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
          <circle cx="50.8" cy="41.5" r="2.2" fill="#52F29D" stroke={S} strokeWidth="1.2" />
        </g>
      );
    case 'dolls': // Скриня іграшок
      return (
        <g>
          <GeneratorPedestal chainId="dolls" />
          {/* Cute pastel bunny ears peeking behind the lid! */}
          <ellipse cx="21" cy="14" rx="3.5" ry="7.5" transform="rotate(-18 21 14)" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" />
          <ellipse cx="21" cy="14.5" rx="1.6" ry="4.5" transform="rotate(-18 21 14.5)" fill="#FFA8C5" />
          {/* Arched quilted toy chest lid */}
          <path d="M8.5 28 C8.5 16.5 18 11.5 32 11.5 C46 11.5 55.5 16.5 55.5 28 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" />
          {/* Glossy chest body */}
          <rect x="8.5" y="28" width="47" height="26.5" rx="4.8" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" />
          {/* Golden trim edges */}
          <rect x="8.5" y="26.5" width="47" height="4.2" rx="1.5" fill="url(#ma-brass)" stroke={S} strokeWidth="1.5" />
          {/* Wide vertical gold ribbon */}
          <rect x="28.5" y="11.5" width="7" height="43" fill="url(#ma-brass)" stroke={S} strokeWidth="1.8" />
          {/* Oversized satin golden bow */}
          <path d="M32 13 C22.5 4.5 14 11.5 21.5 17 C27 20 32 13 32 13 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 13 C41.5 4.5 50 11.5 42.5 17 C37 20 32 13 32 13 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="13.5" r="4" fill="#FFF0A8" stroke={S} strokeWidth="1.9" />
          {/* Sparkling heart emblem on left */}
          <path d="M18.5 44.5 C14.5 41.5 14.5 37 17.5 37 C18.5 37 18.5 38.2 18.5 38.2 C18.5 38.2 19 37 20 37 C23 37 22.5 41.5 18.5 44.5 Z" fill="#FFF5F9" stroke={S} strokeWidth="1.2" />
          <ellipse cx="18" cy="20" rx="6.5" ry="2.6" fill="url(#ma-gloss)" transform="rotate(-18 18 20)" />
        </g>
      );
    case 'penguins': // Крижана брила
    default:
      return (
        <g>
          <GeneratorPedestal chainId="penguins" />
          {/* Faceted glacier crystal cluster with deep sapphire shade */}
          <polygon points="8,49 12.5,20 26,8.5 42,12 55,25 56,49 40,55.5 19,55.5" fill="url(#ma-ice-deep)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Left bright sunlit ice facet */}
          <polygon points="12.5,20 26,8.5 31,26 17,36" fill="#ECFBFF" opacity="0.78" />
          {/* Top-right crystal prism facet */}
          <polygon points="26,8.5 42,12 46,28 31,26" fill="url(#ma-ice)" opacity="0.9" />
          {/* Lower snow ledge */}
          <path d="M10 47 C18 42 46 42 54 47 L40 55 H19 Z" fill="#F2FDFF" opacity="0.6" />
          {/* Cute chubby penguin mascot peeking proudly */}
          <ellipse cx="32" cy="40" rx="10.8" ry="12" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="32" cy="43.5" rx="6.6" ry="7.8" fill="url(#ma-cream)" />
          {/* Cozy red scarf */}
          <path d="M23.5 41.5 Q32 45 40.5 41.5" stroke="url(#ma-red)" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <rect x="36" y="42" width="4.2" height="7" rx="1.5" fill="url(#ma-red)" stroke={S} strokeWidth="1.2" />
          {/* Expressive glossy eyes */}
          <circle cx="28" cy="36" r="2.4" fill="#FFFFFF" />
          <circle cx="36" cy="36" r="2.4" fill="#FFFFFF" />
          <circle cx="28.3" cy="36.1" r="1.25" fill={S} />
          <circle cx="35.7" cy="36.1" r="1.25" fill={S} />
          <circle cx="28.7" cy="35.5" r="0.55" fill="#FFFFFF" />
          <circle cx="36.1" cy="35.5" r="0.55" fill="#FFFFFF" />
          {/* Shiny golden beak */}
          <polygon points="28.2,37.8 35.8,37.8 32,42.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.4" strokeLinejoin="round" />
          {/* Tiny snowflake glint */}
          <path d="M18 17 L19.2 19.5 L21.8 20.5 L19.2 21.5 L18 24 L16.8 21.5 L14.2 20.5 L16.8 19.5 Z" fill="#FFFFFF" opacity="0.92" />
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
          <path d="M11.5 30.5 C11.5 17 22 12 32 12 C42 12 52.5 17 52.5 30.5 C52.5 35 49 38 46 36 C43 34 42 40 38 40 C34 40 33 36 30 38 C26 41 24 35 20 38 C16 40 11.5 36 11.5 30.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.2" />
          <circle cx="32" cy="32.5" r="7" fill="#F7EFE2" stroke={S} strokeWidth="2.2" />
          <ellipse cx="22" cy="19" rx="7" ry="3" fill="url(#ma-gloss)" transform="rotate(-22 22 19)" />
          <rect x="20" y="21" width="5.5" height="2.6" rx="1.3" transform="rotate(25 20 21)" fill="#FFE066" />
          <rect x="36" y="19" width="5.5" height="2.6" rx="1.3" transform="rotate(-20 36 19)" fill="#7AD4B4" />
          <rect x="42" y="27" width="5.5" height="2.6" rx="1.3" transform="rotate(35 42 27)" fill="#FFFFFF" />
          <rect x="16" y="30" width="5.5" height="2.6" rx="1.3" transform="rotate(-30 16 30)" fill="#8FC5F5" />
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
          <circle cx="32" cy="13.5" r="5.5" fill="url(#ma-red)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="30" cy="11.5" rx="2" ry="1.4" fill="#FFFFFF" opacity="0.85" />
          <path d="M33 9 C36.5 5 41 5 42.5 7.5" stroke="#22804B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={23} cy={53} />
          <ellipse cx="32" cy="49" rx="23" ry="6" fill="url(#ma-steel)" stroke={S} strokeWidth="2" />
          <path d="M11 45 L46 25 L54 45 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M11 36 L47 22 L50 29 L11 42 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="1.7" />
          <path d="M11 45 L11 31 L45 18 L50 27 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="34" cy="18.5" r="6" fill="url(#ma-red)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="32" cy="16.5" rx="2.2" ry="1.4" fill="#FFFFFF" opacity="0.85" />
        </g>
      );
    case 8:
    default:
      return (
        <g>
          <GroundShadow rx={25} cy={55} />
          <ellipse cx="32" cy="52" rx="24.5" ry="5.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2" />
          <rect x="10" y="34" width="44" height="17" rx="3.5" fill="url(#ma-pink)" stroke={S} strokeWidth="2.3" />
          <path d="M10 36 Q15.5 42 21 36 T32 36 T43 36 T54 36 V34 H10 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.6" />
          <rect x="16" y="21" width="32" height="14" rx="3.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" />
          <path d="M16 24 Q21.5 29 27 24 T38 24 T48 24 V21 H16 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="1.4" />
          <circle cx="21.5" cy="19.5" r="3.6" fill="url(#ma-red)" stroke={S} strokeWidth="1.6" />
          <circle cx="42.5" cy="19.5" r="3.6" fill="url(#ma-red)" stroke={S} strokeWidth="1.6" />
          <rect x="29.8" y="9" width="4.4" height="12" rx="1.2" fill="url(#ma-blue)" stroke={S} strokeWidth="1.7" />
          <path d="M32 2 C35.5 5.5 35.5 10 32 10 C28.5 10 28.5 5.5 32 2 Z" fill="url(#ma-gold)" stroke="#C2740A" strokeWidth="1.3" />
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
          <path d="M32 54 V30" stroke="#22804B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M32 44 C21 44 18 37 22 34.5 C25.5 33 31 39 32 44 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2" />
          <path d="M32 46 C43 46 46 39 42 36.5 C38.5 35 33 41 32 46 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2" />
          <path d="M32 12 C22 20 21 31 32 35 C43 31 42 20 32 12 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.3" />
          <ellipse cx="28" cy="21" rx="3" ry="5" fill="url(#ma-gloss)" transform="rotate(14 28 21)" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={15} cy={55} />
          <path d="M32 36 V54" stroke="#22804B" strokeWidth="4" strokeLinecap="round" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse key={deg} cx="32" cy="17" rx="5" ry="9.2" fill="url(#ma-cream)" stroke={S} strokeWidth="1.9" transform={`rotate(${deg} 32 28)`} />
          ))}
          <circle cx="32" cy="28" r="7.8" fill="url(#ma-gold)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="29.5" cy="25.5" rx="2.8" ry="1.8" fill="#FFFFFF" opacity="0.7" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <path d="M32 34 V54" stroke="#22804B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M31 50 C18 46 14 34 21 29 C26.5 32.5 29 41 31 50 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.1" />
          <path d="M33 50 C46 46 50 34 43 29 C37.5 32.5 35 41 33 50 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.1" />
          <path d="M18.5 19.5 C17.5 32 22.5 36.5 32 36.5 C41.5 36.5 46.5 32 45.5 19.5 L38 25 L32 11 L26 25 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <ellipse cx="26" cy="23" rx="2.5" ry="5" fill="url(#ma-gloss)" transform="rotate(-12 26 23)" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <path d="M32 36 V55" stroke="#22804B" strokeWidth="4.4" strokeLinecap="round" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse key={deg} cx="32" cy="14.5" rx="4.4" ry="9.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" transform={`rotate(${deg} 32 28)`} />
          ))}
          <circle cx="32" cy="28" r="9.8" fill="url(#ma-coffee)" stroke={S} strokeWidth="2.2" />
          <ellipse cx="29" cy="24.5" rx="3.2" ry="1.8" fill="#FFFFFF" opacity="0.35" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <path d="M17 28 L32 54 L47 28 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M22.5 40 H41.5" stroke="url(#ma-red)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="21.5" cy="24" r="7.5" fill="url(#ma-pink)" stroke={S} strokeWidth="2.1" />
          <circle cx="42.5" cy="24" r="7.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" />
          <circle cx="32" cy="17.5" r="8.5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.1" />
          <circle cx="32" cy="29" r="6.2" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
        </g>
      );
    case 8:
    default:
      return (
        <g>
          <GroundShadow rx={17} cy={55} />
          <path d="M20 40 H44 L39.5 54 H24.5 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="18" y="37.5" width="28" height="5.5" rx="2.5" fill="url(#ma-crust)" stroke={S} strokeWidth="2.1" />
          <path d="M32 37.5 C32 29 28 24 32 17" stroke="#22804B" strokeWidth="3.5" fill="none" />
          <ellipse cx="21" cy="23" rx="8.5" ry="6.2" transform="rotate(-20 21 23)" fill="url(#ma-purple)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="43" cy="23" rx="8.5" ry="6.2" transform="rotate(20 43 23)" fill="url(#ma-purple)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="32" cy="13.5" rx="7" ry="8.5" fill="url(#ma-purple)" stroke={S} strokeWidth="2.1" />
          <ellipse cx="26.5" cy="30" rx="5.8" ry="6.2" transform="rotate(15 26.5 30)" fill="url(#ma-purple)" stroke={S} strokeWidth="2" />
          <ellipse cx="37.5" cy="30" rx="5.8" ry="6.2" transform="rotate(-15 37.5 30)" fill="url(#ma-purple)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="23" r="4.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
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
            <rect x="27.5" y="22.5" width="9" height="32" rx="4" fill="url(#ma-wood)" stroke={S} strokeWidth="2.3" />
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
            <path d="M21 14 C21 7.5 43 7.5 43 14 C43 20.5 37.5 24.5 32 24.5 C26.5 24.5 21 20.5 21 14 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <rect x="28.5" y="6.5" width="7" height="9.5" fill="#F5EFE4" />
            <circle cx="32" cy="48" r="8.5" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" />
            <circle cx="32" cy="48" r="3.6" fill="#F5EFE4" stroke={S} strokeWidth="1.8" />
          </g>
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={22} cy={52} />
          <path d="M12 24 L55 13 L55 27 L49.5 25 L46.5 30.5 L41 27 L38 33 L33 30 L30 35.5 L25 32 L22 37.5 L12 37.5 Z" fill="url(#ma-steel)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M8 21.5 H21 C24.5 21.5 26.5 25 25.5 29 L22 45.5 C21 49.5 18 50.5 14 49.5 L9 48 C6 47 6 44 7 40 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="11" y="29.5" width="7" height="12.5" rx="3.2" fill="#F5EFE4" stroke={S} strokeWidth="2" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={20} cy={55} />
          <path d="M46 25 H57.5" stroke="url(#ma-steel)" strokeWidth="4" strokeLinecap="round" />
          <rect x="38" y="19.5" width="9.5" height="11" rx="2.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2" />
          <rect x="9" y="15.5" width="30" height="19" rx="6.5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.4" />
          <path d="M16.5 34.5 H28 L25 49.5 H14.5 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="10.5" y="48" width="18.5" height="7.5" rx="2.8" fill="url(#ma-slate)" stroke={S} strokeWidth="2.2" />
          <circle cx="29" cy="25" r="3.4" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <path d="M14 20 H26" stroke="url(#ma-gloss)" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 8:
    default:
      return (
        <g>
          <GroundShadow rx={23} cy={55} />
          <rect x="9" y="16" width="46" height="36.5" rx="5.5" fill="url(#ma-blue)" stroke={S} strokeWidth="2.4" />
          <rect x="13.5" y="20.5" width="37" height="27.5" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="1.8" opacity="0.22" />
          <path d="M22 16 V10.5 H42 V16" fill="none" stroke="url(#ma-gold)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M22 40 L40 23" stroke="url(#ma-steel)" strokeWidth="5" strokeLinecap="round" />
          <path d="M23 24 L41 41" stroke="url(#ma-gold)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="32" cy="32" r="5.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <path d="M14 19 H35" stroke="url(#ma-gloss)" strokeWidth="2.5" strokeLinecap="round" />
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
          <path d="M45 29.5 C52.5 29.5 52.5 42 44 43" fill="none" stroke="url(#ma-cream)" strokeWidth="4.5" />
          <path d="M14.5 23.5 H49.5 C49.5 41.5 42 48.5 32 48.5 C22 48.5 14.5 41.5 14.5 23.5 Z" fill="url(#ma-green)" stroke={S} strokeWidth="2.3" />
          <ellipse cx="32" cy="23.5" rx="17.5" ry="5.8" fill="url(#ma-cream)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="23.5" r="3.4" fill="#B57B4C" opacity="0.7" />
        </g>
      );
    case 4:
      return (
        <g>
          <GroundShadow rx={21} cy={53} />
          <path d="M46 28 C53.5 28 53.5 41 45 42" fill="none" stroke="url(#ma-crust)" strokeWidth="4.8" />
          <path d="M13.5 21.5 H50.5 C50.5 42 43 50.5 32 50.5 C21 50.5 13.5 42 13.5 21.5 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="21.5" rx="18.5" ry="6.8" fill="url(#ma-coffee)" stroke={S} strokeWidth="2" />
          <path d="M32 25 C26.5 22 26.5 17.5 30 17.5 C31.5 17.5 32 19 32 19 C32 19 32.5 17.5 34 17.5 C37.5 17.5 37.5 22 32 25 Z" fill="#FFFFFF" />
        </g>
      );
    case 5:
      return (
        <g>
          <GroundShadow rx={17} cy={54} />
          <line x1="37" y1="7" x2="32" y2="28" stroke="#22804B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M17.5 22 H46.5 L42.5 52.5 H21.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="32" cy="22" rx="14.5" ry="4.6" fill="#FFE0EA" stroke={S} strokeWidth="2" />
          <circle cx="23.5" cy="18.5" r="5.5" fill="url(#ma-red)" stroke={S} strokeWidth="1.9" />
          <line x1="25" y1="29" x2="27" y2="47" stroke="url(#ma-gloss)" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
    case 6:
      return (
        <g>
          <GroundShadow rx={17} cy={54} />
          <line x1="38.5" y1="7.5" x2="33" y2="30" stroke="#DE4652" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M17.5 19.5 H46.5 L43 52.5 H21 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="32" cy="19.5" rx="14.5" ry="4.2" fill="#FFF7CC" stroke={S} strokeWidth="2" />
          <circle cx="44.5" cy="19" r="8" fill="url(#ma-gold)" stroke={S} strokeWidth="2.1" />
          <circle cx="44.5" cy="19" r="4.8" fill="#FFF4B8" />
          <rect x="24" y="30" width="7.5" height="7.5" rx="2" transform="rotate(15 24 30)" fill="#FFFFFF" opacity="0.72" />
        </g>
      );
    case 7:
      return (
        <g>
          <GroundShadow rx={20} cy={54} />
          <path d="M46 31 C53.5 31 53.5 43.5 44 43.5" fill="none" stroke="url(#ma-red)" strokeWidth="4.8" />
          <rect x="13.5" y="25" width="35" height="27.5" rx="5.5" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" />
          <path d="M14.5 25 C14.5 14 24 11 32 11 C40 11 49.5 14 49.5 25 Z" fill="url(#ma-cream)" stroke={S} strokeWidth="2.2" />
          <rect x="23" y="18" width="7.5" height="6.5" rx="2" fill="#FFFFFF" stroke={S} strokeWidth="1.5" />
          <rect x="33" y="17" width="7.5" height="6.5" rx="2" fill="#FFFFFF" stroke={S} strokeWidth="1.5" />
          <path d="M18 32 H25" stroke="url(#ma-gloss)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 8:
    default:
      return (
        <g>
          <GroundShadow rx={16} cy={55} />
          <ellipse cx="32" cy="52" rx="13.5" ry="3.8" fill="url(#ma-steel)" stroke={S} strokeWidth="2" />
          <line x1="32" y1="36" x2="32" y2="51.5" stroke="url(#ma-steel)" strokeWidth="4.8" />
          <path d="M12.5 17.5 H51.5 L32 39.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="37.5" y1="9" x2="32" y2="23" stroke="#22804B" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="19" cy="14.5" r="5.4" fill="url(#ma-green)" stroke={S} strokeWidth="1.9" />
          <circle cx="43.5" cy="15.5" r="4.8" fill="url(#ma-gold)" stroke={S} strokeWidth="1.9" />
          <circle cx="32" cy="24.5" r="3.8" fill="url(#ma-purple)" stroke={S} strokeWidth="1.6" />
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
          <path d="M21 13 C26.5 10 37.5 10 43 13 L41 46.5 C37.5 51.5 26.5 51.5 23 46.5 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M25 17 H39 L37 43 C34 46 30 46 27 43 Z" fill="url(#ma-gloss)" opacity="0.6" />
          <rect x="17.5" y="22.5" width="29" height="4.8" rx="2.4" fill="url(#ma-slate)" stroke={S} strokeWidth="1.8" />
          <rect x="18.5" y="36" width="27" height="4.8" rx="2.4" fill="url(#ma-slate)" stroke={S} strokeWidth="1.8" />
        </g>
      );
    case 3:
      return (
        <g>
          <GroundShadow rx={24} cy={54} />
          <path d="M11 23 L25 21 L33 34 L51 38 C55 39 55.5 46.5 51.5 48.5 H11 C8 48.5 8 43 9.5 38 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M22.5 31.5 L36.5 42" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M17.5 35 L29 44" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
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
          <path d="M22 13 L9 21.5 L14.5 32.5 L20.5 28 V52.5 H43.5 V28 L49.5 32.5 L55 21.5 L42 13 L36 17.5 C34 21 30 21 28 17.5 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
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
    default:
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
          <rect x="44.5" y="39.5" width="7.2" height="4.8" rx="1.2" fill="url(#ma-pink)" stroke={S} strokeWidth="1.2" />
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
          <rect x="20.5" y="17.5" width="10" height="10" rx="2.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.2" />
          <rect x="33.5" y="17.5" width="10" height="10" rx="2.5" fill="url(#ma-pink)" stroke={S} strokeWidth="1.2" />
          <rect x="20.5" y="30.5" width="10" height="10" rx="2.5" fill="url(#ma-green)" stroke={S} strokeWidth="1.2" />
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
    default:
      return (
        <g>
          <GroundShadow rx={27} cy={56} />
          <rect x="40" y="12.5" width="17.5" height="40" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          <circle cx="48.8" cy="24" r="5.2" fill="url(#ma-ice)" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="48.8" cy="39" r="5.2" fill="url(#ma-pink)" stroke="#FFFFFF" strokeWidth="1.3" />
          <rect x="5.5" y="15.5" width="32.5" height="24.5" rx="3.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          <rect x="8.5" y="18.5" width="26.5" height="18.5" rx="1.8" fill="#1D2D44" />
          <path d="M11.5 31.5 L18 24 L24 29 L31.5 21.5" stroke="#5CE1E6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="18.5" y="40" width="6.5" height="5.5" fill="url(#ma-steel)" />
          <rect x="11.5" y="45" width="20.5" height="4" rx="1.6" fill="url(#ma-steel)" stroke={S} strokeWidth="1.6" />
          <rect x="6.5" y="50" width="30" height="5.5" rx="1.8" fill="url(#ma-cream)" stroke={S} strokeWidth="1.7" />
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
          <path d="M18.5 30 H45.5 L50.5 52.5 H13.5 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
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
          <rect x="17.5" y="33" width="9.5" height="9.5" rx="1.8" fill="url(#ma-ice)" stroke={S} strokeWidth="1.9" />
          <rect x="37" y="33" width="9.5" height="9.5" rx="1.8" fill="url(#ma-ice)" stroke={S} strokeWidth="1.9" />
          <path d="M27 54.5 V42 C27 38 37 38 37 42 V54.5 Z" fill="url(#ma-pink)" stroke={S} strokeWidth="2" />
          <circle cx="32" cy="20" r="4.2" fill="url(#ma-gold)" stroke={S} strokeWidth="1.8" />
        </g>
      );
    case 8:
    default:
      return (
        <g>
          <GroundShadow rx={26} cy={56} />
          <rect x="7.5" y="12.5" width="49" height="40.5" rx="4.5" fill="url(#ma-purple)" stroke={S} strokeWidth="2.4" />
          <rect x="12.5" y="17.5" width="39" height="28.5" rx="2.2" fill="#2A1F33" />
          <path d="M12.5 17.5 H26 C20 28 22 38 12.5 46 Z" fill="url(#ma-red)" stroke={S} strokeWidth="1.9" />
          <path d="M51.5 17.5 H38 C44 28 42 38 51.5 46 Z" fill="url(#ma-red)" stroke={S} strokeWidth="1.9" />
          <circle cx="32" cy="33.5" r="6.5" fill="#FCE0C4" stroke={S} strokeWidth="1.7" />
          <path d="M26.5 46 C26.5 39.5 37.5 39.5 37.5 46 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" />
          <rect x="5.5" y="47" width="53" height="7.5" rx="2.8" fill="url(#ma-wood)" stroke={S} strokeWidth="2.2" />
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
          <rect x="18.5" y="29" width="27" height="6.8" rx="3.4" fill="url(#ma-red)" stroke={S} strokeWidth="2" />
          <path d="M36 34.5 L42.5 44.5 L36.5 45.5 L33 35.5 Z" fill="url(#ma-red)" stroke={S} strokeWidth="1.9" strokeLinejoin="round" />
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
          <rect x="11.5" y="42" width="39" height="5.5" rx="2.5" fill="url(#ma-red)" stroke={S} strokeWidth="2" />
          <ellipse cx="30" cy="28" rx="12.5" ry="15.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.3" />
          <ellipse cx="31" cy="31.5" rx="7.8" ry="10.2" fill="url(#ma-cream)" />
          <circle cx="27" cy="20" r="2" fill="#FFFFFF" />
          <circle cx="35" cy="20" r="2" fill="#FFFFFF" />
          <polygon points="31,21 39.5,23 31,26.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M21.5 16 C25.5 8.5 36.5 8.5 38.5 16 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="1.9" />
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
          <rect x="16.5" y="18" width="31" height="4.8" rx="2.4" fill="url(#ma-blue)" stroke={S} strokeWidth="1.8" />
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
          <path d="M16 25.5 L9.5 50.5 H54.5 L48 25.5 Z" fill="url(#ma-red)" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="32" cy="36" rx="15.5" ry="17.5" fill="url(#ma-slate)" stroke={S} strokeWidth="2.4" />
          <ellipse cx="32" cy="40" rx="10.2" ry="11.8" fill="url(#ma-cream)" />
          <path d="M21.5 20 L24 9.5 L32 15.5 L40 9.5 L42.5 20 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="26.8" cy="27" r="2.1" fill="#FFFFFF" />
          <circle cx="37.2" cy="27" r="2.1" fill="#FFFFFF" />
          <polygon points="28,29 36,29 32,34.5" fill="url(#ma-gold)" stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
      );
    case 8:
    default:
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
  }
}

function renderBonus(chainId: ChainId, level: number) {
  if (chainId === 'coin') {
    const count = Math.min(3, Math.ceil(level / 2));
    return (
      <g>
        <GroundShadow rx={19} cy={53} />
        {level >= 5 ? (
          <>
            <rect x="11.5" y="24.5" width="41" height="26.5" rx="4.5" fill="url(#ma-wood)" stroke={S} strokeWidth="2.4" />
            <path d="M11.5 28 L16 17.5 H48 L52.5 28 Z" fill="url(#ma-crust)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
            <rect x="26.5" y="23.5" width="11" height="10.5" rx="2.5" fill="url(#ma-gold)" stroke={S} strokeWidth="2" />
            <circle cx="24" cy="20.5" r="4.5" fill="url(#ma-gold)" />
            <circle cx="40" cy="20.5" r="4.5" fill="url(#ma-gold)" />
          </>
        ) : (
          Array.from({ length: count }).map((_, idx) => {
            const dx = count === 1 ? 0 : idx === 0 ? -9 : idx === 1 ? 9 : 0;
            const dy = count === 1 ? 0 : idx === 2 ? -10 : 5;
            return (
              <g key={idx} transform={`translate(${dx} ${dy})`}>
                <circle cx="32" cy="32" r={level === 1 ? 13.5 : 16.5} fill="url(#ma-gold)" stroke={S} strokeWidth="2.3" />
                <circle cx="32" cy="32" r={level === 1 ? 9.5 : 12} fill="#FFE066" stroke="#B87A14" strokeWidth="1.6" />
                <path d="M32 25 V39 M28 29 C28 26 36 26 36 29 C36 32 28 32 28 35 C28 38 36 38 36 35" stroke="#8C5608" strokeWidth="2.4" fill="none" strokeLinecap="round" />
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
        <GroundShadow rx={16} cy={55} />
        <g transform={`translate(32 32) scale(${scale}) translate(-32 -32)`}>
          <circle cx="32" cy="32" r="22" fill="#FFE680" opacity={level >= 3 ? 0.55 : 0.35} />
          <path d="M36.5 8 L15.5 35 H31 L26.5 56 L49 27 H33.5 Z" fill="url(#ma-gold)" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M33.5 14 L21.5 31 H31" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
        </g>
      </g>
    );
  }

  const scale = 0.8 + level * 0.08;
  return (
    <g>
      <GroundShadow rx={16} cy={55} />
      <g transform={`translate(32 32) scale(${scale}) translate(-32 -32)`}>
        <circle cx="32" cy="32" r="22" fill="#A8D8FA" opacity={level >= 3 ? 0.55 : 0.35} />
        <path d="M32 8.5 L38.8 23.2 L54.5 25.2 L42.8 36.5 L45.8 52.5 L32 44.5 L18.2 52.5 L21.2 36.5 L9.5 25.2 L25.2 23.2 Z" fill="url(#ma-blue)" stroke={S} strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M32 16 L35.5 24.5 L24.5 27 Z" fill="#FFFFFF" opacity="0.45" />
      </g>
    </g>
  );
}

export function ItemArtwork({ kind, chainId, level, className = 'w-full h-full' }: ItemArtworkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <SharedDefs />
      {kind === 'generator'
        ? renderGenerator(chainId)
        : kind === 'bonus'
          ? renderBonus(chainId, level)
          : chainId === 'bakery'
            ? renderBakery(level)
            : chainId === 'garden'
              ? renderGarden(level)
              : chainId === 'tools'
                ? renderTools(level)
                : chainId === 'coffee'
                  ? renderCoffee(level)
                  : chainId === 'football'
                    ? renderFootball(level)
                    : chainId === 'tech'
                      ? renderTech(level)
                      : chainId === 'dolls'
                        ? renderDolls(level)
                        : renderPenguins(level)}
    </svg>
  );
}
