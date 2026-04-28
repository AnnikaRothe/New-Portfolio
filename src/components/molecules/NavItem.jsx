export default function NavItem({ label, href, active = false, color = 'pink' }) {
  const colorClasses = {
    pink: {
      active: 'text-neon-pink drop-shadow-lg border-l-4 border-neon-pink',
      inactive: 'text-white hover:text-neon-pink',
    },
    green: {
      active: 'text-neon-green drop-shadow-lg border-l-4 border-neon-green',
      inactive: 'text-white hover:text-neon-green',
    },
  };

  const classes = active ? colorClasses[color].active : colorClasses[color].inactive;

  return (
    <a
      href={href}
      className={`text-lg font-bold transition-all duration-300 block py-3 px-4 rounded-lg ${classes}`}
    >
      {label}
    </a>
  );
}
