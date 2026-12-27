import type { Faction, PrimaryAttribute } from '../types/hero';

interface EmblemProps {
  className?: string;
}

export function AttributeEmblem({
  attribute,
  className = 'w-4 h-4',
}: {
  attribute: PrimaryAttribute;
  className?: string;
}) {
  if (attribute === 'Strength') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z"
          stroke="#E0483B"
          strokeWidth="1.75"
          fill="#E0483B"
          fillOpacity="0.16"
        />
        <path
          d="M8.5 14.5L10.5 9.5H13.5L15.5 14.5H8.5Z"
          fill="#F87171"
        />
      </svg>
    );
  }

  if (attribute === 'Agility') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="8.75"
          stroke="#22C55E"
          strokeWidth="1.75"
          fill="#22C55E"
          fillOpacity="0.15"
        />
        <path
          d="M16.5 7.5L12.5 14.5L7.5 16.5L11.5 9.5L16.5 7.5Z"
          fill="#4ADE80"
        />
      </svg>
    );
  }

  if (attribute === 'Intelligence') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="8.75"
          stroke="#38BDF8"
          strokeWidth="1.75"
          fill="#38BDF8"
          fillOpacity="0.15"
        />
        <path
          d="M12 6.5L14 10L17.5 12L14 14L12 17.5L10 14L6.5 12L10 10L12 6.5Z"
          fill="#7DD3FC"
        />
      </svg>
    );
  }

  // Universal: tri-faceted prism emblem
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="8.75"
        stroke="#D99B38"
        strokeWidth="1.75"
        fill="#D99B38"
        fillOpacity="0.15"
      />
      <path d="M12 6.5L16.5 14.5H7.5L12 6.5Z" stroke="#F5C55A" strokeWidth="1.6" />
      <circle cx="12" cy="12.2" r="1.8" fill="#F5C55A" />
    </svg>
  );
}

export function FactionCrest({
  faction,
  className = 'w-4 h-4',
}: {
  faction: Faction;
  className?: string;
}) {
  if (faction === 'Radiant') {
    return (
      <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path
          d="M10 2.2L12.4 7.6L17.8 10L12.4 12.4L10 17.8L7.6 12.4L2.2 10L7.6 7.6L10 2.2Z"
          stroke="#6EE7B7"
          strokeWidth="1.5"
          fill="#10B981"
          fillOpacity="0.2"
        />
      </svg>
    );
  }
  if (faction === 'Dire') {
    return (
      <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 4.5L10 2.5L16 4.5L14.2 14.5L10 17.5L5.8 14.5L4 4.5Z"
          stroke="#FCA5A5"
          strokeWidth="1.5"
          fill="#DC2626"
          fillOpacity="0.22"
        />
        <path d="M7.5 8.5L12.5 13.5M12.5 8.5L7.5 13.5" stroke="#FCA5A5" strokeWidth="1.35" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="12"
        height="12"
        rx="2"
        transform="rotate(45 10 10)"
        stroke="#CBD5E1"
        strokeWidth="1.5"
        fill="#94A3B8"
        fillOpacity="0.18"
      />
    </svg>
  );
}

export function AghanimsShardIcon({ className = 'w-5 h-5' }: EmblemProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.8 2.5L18.2 9.4L15.4 20.5L7.8 18.2L5.8 10.6L12.8 2.5Z"
        stroke="#60A5FA"
        strokeWidth="1.6"
        fill="#3B82F6"
        fillOpacity="0.2"
      />
      <path d="M12.8 2.5L11.5 13.5L15.4 20.5" stroke="#93C5FD" strokeWidth="1.2" />
    </svg>
  );
}

export function AghanimsScepterIcon({ className = 'w-5 h-5' }: EmblemProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 19L14.5 9.5" stroke="#93C5FD" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M14.2 5.2L18.8 5.2L18.8 9.8L15.5 11.4L12.6 8.5L14.2 5.2Z"
        stroke="#60A5FA"
        strokeWidth="1.6"
        fill="#3B82F6"
        fillOpacity="0.24"
      />
      <circle cx="16.4" cy="7.6" r="1.25" fill="#DBEAFE" />
    </svg>
  );
}

export function ComplexityPips({
  level,
  accentClass,
}: {
  level: 1 | 2 | 3;
  accentClass: string;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5"
      aria-label={`Complexity ${level} out of 3`}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((pip) => (
          <span
            key={pip}
            className={`inline-block w-2 h-2 rotate-45 border ${
              pip <= level
                ? `${accentClass} border-current bg-current`
                : 'border-[#475569] bg-transparent'
            }`}
          />
        ))}
      </span>
      <span className="text-[#94A3B8] font-mono-tabular text-xs">
        Complexity {level}/3
      </span>
    </span>
  );
}
