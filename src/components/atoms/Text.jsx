export default function Text({ children, size = 'base', color = 'white', className = '' }) {
  const sizes = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  const colors_map = {
    white: 'text-white',
    pink: 'text-neon-pink',
    green: 'text-neon-green',
    violet: 'text-neon-violet',
    gray: 'text-gray-400',
  };

  return (
    <p className={`${sizes[size]} ${colors_map[color]} ${className}`}>
      {children}
    </p>
  );
}
