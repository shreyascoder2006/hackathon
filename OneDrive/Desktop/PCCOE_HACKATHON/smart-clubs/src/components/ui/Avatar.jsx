export default function Avatar({ src, alt, size = 'md', emoji, className = '' }) {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-2xl',
  };

  if (emoji) {
    return (
      <div 
        className={`${sizes[size]} rounded-full bg-gradient-to-br from-accent-teal to-accent-violet flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-white">{emoji}</span>
      </div>
    );
  }

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${sizes[size]} rounded-full object-cover ${className}`}
      />
    );
  }

  // Default avatar with initials
  const initials = alt
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '??';

  return (
    <div 
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-accent-gold to-accent-coral flex items-center justify-center font-semibold text-white ${className}`}
      aria-label={alt}
    >
      {initials}
    </div>
  );
}
