import { NavLink } from 'react-router-dom';
import { Settings, MoreVertical } from 'lucide-react';
import Logo from '../../assets/TestLogo.svg'; 
import ProfilePic from '../../assets/profilePic.png';
import { navItems } from './navItems';


const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 md:px-8 py-3 bg-white rounded-full mx-2 md:mx-4 mt-4 shadow-sm sticky top-4 z-50 h-18">
      {/* Logo */}
      <img src={Logo} alt="TechCare Logo" className="h-8 md:h-10 w-auto" />

      {/* Desktop Navigation - Hidden on Mobile */}
      <nav className="hidden md:flex gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 text-sm font-bold ${
                isActive ? 'bg-primary text-navy' : 'text-navy hover:bg-gray-100'
              }`
            }
          >
            <item.icon size={18} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Profile & Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        <div className="flex items-center gap-2 pr-2 md:pr-3 border-r border-gray-100">
          <img src={ProfilePic} alt="Dr. Jose" className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover" />
          <div className="hidden xl:block text-sm">
            <p className="font-bold text-navy leading-none">Dr. Jose Simmons</p>
            <p className="text-gray-text text-xs">General Practitioner</p>
          </div>
        </div>
        <div className="flex gap-1 md:gap-3">
           <button className="p-1 text-navy hover:bg-gray-100 rounded-full transition-colors">
             <Settings size={20} />
           </button>
           <button className="p-1 text-navy hover:bg-gray-100 rounded-full transition-colors">
             <MoreVertical size={20} />
           </button>
        </div>
      </div>
    </header>
  );
};

export default Header;