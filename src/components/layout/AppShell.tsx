import { Outlet } from 'react-router-dom';
import Header from './Header';
import MobileNav from './MobileNav';

const AppShell = () => {
  return (
    <div className="h-screen flex flex-col bg-[#F6F7F8] font-manrope overflow-hidden">
      <Header />
      <main className="flex-1 overflow-hidden p-2 md:p-4 lg:p-6 pb-20 md:pb-4">
        <Outlet />
      </main>
      <MobileNav />
    </div>
  );
};

export default AppShell