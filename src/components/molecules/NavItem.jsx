export default function NavItem({ label, href, active = false, color = 'pink' }) {
  const colors = {
    pink: active ? 'text-neon-pink drop-shadow-lg' : 'text-white hover:text-neon-pink',
    green: active ? 'text-neon-green drop-shadow-lg' : 'text-white hover:text-neon-green',
  };

  return (
    <a
      href={href}
      className={`text-lg font-bold transition-all duration-300 block py-3 px-4 rounded-lg ${colors[color]} ${
        active ? `border-l-4 border-${color === 'pink' ? 'neon-pink' : 'neon-green'}` : ''
      }`}
    >
      {label}
    </a>
  );
}
