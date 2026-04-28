export default function Button({ children, variant = 'pink', className = '', ...props }) {
  const variants = {
    pink: 'bg-neon-pink text-black shadow-neon-pink hover:shadow-lg transition-all',
    green: 'bg-neon-green text-black shadow-neon-green hover:shadow-lg transition-all',
    violet: 'border-2 border-neon-violet text-neon-violet shadow-neon-violet hover:shadow-lg transition-all bg-transparent',
    cyan: 'border-2 border-neon-cyan text-neon-cyan shadow-neon-cyan hover:shadow-lg transition-all bg-transparent',
  };

  return (
    <button
      className={`px-6 py-3 font-bold rounded-lg transition-all duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
