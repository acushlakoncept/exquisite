import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from './layout/Navigation';
import Footer from './Footer';
import { ToastContainer } from './ui/Toast';
import { useCartStore, useUserStore } from '../stores';

const Layout: React.FC = () => {
  const totalItems = useCartStore((state) => state.totalItems);
  const isLoggedIn = useUserStore((state) => state.isLoggedIn);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-orange-50">
      <Navigation cartItemCount={totalItems} isLoggedIn={isLoggedIn} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
};

export default Layout;
