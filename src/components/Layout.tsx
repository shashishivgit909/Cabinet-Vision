import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar, SiteMasthead } from './Navbar';
import { Footer } from './Footer';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#4C4847] text-[#DDD9CE]">
      <Navbar />
      <SiteMasthead />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
