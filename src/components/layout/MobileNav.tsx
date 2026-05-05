import { NavLink } from 'react-router-dom';
import { navItems } from './navItems';

const MobileNav = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50 pb-safe">
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-primary' : 'text-gray-text hover:text-navy'
            }`
          }
        >
          <item.icon size={16} strokeWidth={1}/>
          <span className="text-[10px] font-bold uppercase tracking-tighter">{item.name}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default MobileNav;