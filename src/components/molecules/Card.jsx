export default function Card({ title, description, icon, color = 'pink', className = '' }) {
  const colorStyles = {
    pink: {
      border: 'border-neon-pink',
      shadow: 'shadow-neon-pink',
      text: 'text-neon-pink',
    },
    green: {
      border: 'border-neon-green',
      shadow: 'shadow-neon-green',
      text: 'text-neon-green',
    },
    violet: {
      border: 'border-neon-violet',
      shadow: 'shadow-neon-violet',
      text: 'text-neon-violet',
    },
  };

  const styles = colorStyles[color];

  return (
    <div className={`border-2 ${styles.border} ${styles.shadow} bg-black/50 backdrop-blur rounded-lg p-6 transition-all duration-300 hover:shadow-lg ${className}`}>
      {icon && <div className="text-4xl mb-4">{icon}</div>}
      <h3 className={`text-xl font-bold ${styles.text} mb-2`}>{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  );
}
