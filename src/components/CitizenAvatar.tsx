import { useState } from 'react';
import { CITIZENS } from '../game/catalog';
import { CitizenDef } from '../game/types';

interface CitizenAvatarProps {
  citizenId: CitizenDef['id'];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-9 h-9 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-16 h-16 text-base',
};

export function CitizenAvatar({ citizenId, size = 'md', className = '' }: CitizenAvatarProps) {
  const [failed, setFailed] = useState(false);
  const citizen = CITIZENS[citizenId];

  if (failed) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} rounded-full shrink-0 flex items-center justify-center font-bold text-white shadow-inner select-none ${className}`}
        style={{ backgroundColor: citizen.fallbackColor }}
        aria-label={citizen.name}
      >
        {citizen.initials}
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} rounded-full shrink-0 overflow-hidden bg-[#F5EFE4] ring-2 ring-[#E0D4BF] shadow-sm ${className}`}
    >
      <img
        src={citizen.avatarUrl}
        alt={`${citizen.name} — ${citizen.role}`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-top"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
