export default function Heading({ level = 1, children, color = 'pink', className = '' }) {
  const colors = {
    pink: 'text-neon-pink drop-shadow-lg',
    green: 'text-neon-green drop-shadow-lg',
    violet: 'text-neon-violet drop-shadow-lg',
    cyan: 'text-neon-cyan drop-shadow-lg',
  };

  const sizes = {
    h1: 'text-5xl font-black',
    h2: 'text-4xl font-bold',
    h3: 'text-3xl font-bold',
    h4: 'text-2xl font-bold',
  };

  const Tag = `h${level}`;

  return (
    <Tag className={`${sizes[`h${level}`]} ${colors[color]} ${className}`}>
      {children}
    </Tag>
  );
}
