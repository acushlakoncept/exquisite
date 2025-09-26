import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND_COLORS } from '@exquisite/shared';

export interface AppNavigationProps {
  cartItemCount?: number;
  isLoggedIn?: boolean;
  className?: string;
}

export function AppNavigation({
  cartItemCount = 0,
  isLoggedIn = false,
  className,
}: AppNavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Products', href: '/products', current: location.pathname === '/products' },
    { name: 'About', href: '/about', current: location.pathname === '/about' },
    { name: 'Contact', href: '/contact', current: location.pathname === '/contact' },
  ];

  return (
    <header className={`bg-white shadow-sm sticky top-0 z-50 ${className}`} role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: BRAND_COLORS.lemonGreen }}
            >
              E
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Exquisite Edibles
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`font-medium transition-colors duration-200 ${
                  item.current
                    ? 'text-lemon-green'
                    : 'text-gray-600 hover:text-lemon-green'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Cart and User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-gray-600 hover:text-lemon-green transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount > 9 ? '9+' : cartItemCount}
                </span>
              )}
            </Link>

            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">Welcome!</span>
                <button className="text-gray-600 hover:text-lemon-green transition-colors duration-200">
                  Account
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-lemon-green font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-lemon-green hover:bg-opacity-80 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-lemon-green transition-colors duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`font-medium transition-colors duration-200 ${
                    item.current
                      ? 'text-lemon-green'
                      : 'text-gray-600 hover:text-lemon-green'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <Link
                  to="/cart"
                  className="flex items-center gap-2 text-gray-600 hover:text-lemon-green transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Cart {cartItemCount > 0 && `(${cartItemCount})`}
                </Link>

                {isLoggedIn ? (
                  <button className="text-left text-gray-600 hover:text-lemon-green transition-colors duration-200">
                    Account
                  </button>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-gray-600 hover:text-lemon-green transition-colors duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="bg-lemon-green hover:bg-opacity-80 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 text-center"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}