import Logo from '../atoms/Logo';
import NavItem from '../molecules/NavItem';

export default function SideNav({ activeSection }) {
  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className="fixed left-0 top-0 h-screen w-64 bg-black border-r-2 border-neon-violet/50 p-8 flex flex-col gap-8 z-50">
      <Logo />

      <div className="flex-1 flex flex-col gap-4">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            label={item.label}
            href={item.href}
            active={activeSection === item.id}
            color={activeSection === item.id ? 'pink' : 'green'}
          />
        ))}
      </div>

      <div className="pt-8 border-t border-neon-violet/30">
        <p className="text-xs text-gray-500 mb-4">Connect</p>
        <div className="flex gap-4">
          <a href="#" className="text-neon-pink hover:drop-shadow-lg transition-all">LinkedIn</a>
          <a href="#" className="text-neon-green hover:drop-shadow-lg transition-all">GitHub</a>
        </div>
      </div>
    </nav>
  );
}
