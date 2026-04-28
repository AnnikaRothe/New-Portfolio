export default function Card({ title, description, icon, color = 'pink', className = '' }) {
  const colors = {
    pink: 'border-neon-pink shadow-neon-pink',
    green: 'border-neon-green shadow-neon-green',
    violet: 'border-neon-violet shadow-neon-violet',
  };

  return (
    <div className={`border-2 ${colors[color]} bg-black/50 backdrop-blur rounded-lg p-6 transition-all duration-300 hover:shadow-lg ${className}`}>
      {icon && <div className="text-4xl mb-4">{icon}</div>}
      <h3 className={`text-xl font-bold text-neon-${color} mb-2`}>{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  );
}
