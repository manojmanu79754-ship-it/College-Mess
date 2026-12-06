interface StudentAvatarProps {
  name: string;
  sizeClass?: string;
}

export function StudentAvatar({ name, sizeClass = 'w-11 h-11' }: StudentAvatarProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      aria-label={name}
      className={`${sizeClass} rounded-full overflow-hidden border-2 border-primary bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 relative select-none`}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <rect width="64" height="64" fill="#FFEDE8" />
        <circle cx="32" cy="24" r="11" fill="#FF6B35" opacity="0.22" />
        <path
          d="M14 58 C14 45 22 39 32 39 C42 39 50 45 50 58"
          fill="#FF6B35"
          opacity="0.22"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-title font-bold text-primary-text tracking-tight text-sm">
        {initials || 'MK'}
      </span>
    </div>
  );
}
