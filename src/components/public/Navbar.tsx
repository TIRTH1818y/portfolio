import React, { useState, useEffect } from 'react';
import type { PortfolioData } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Moon, Sun, Menu, X, Shield, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  data: PortfolioData;
  onOpenAdmin: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ data, onOpenAdmin, onOpenResume }) => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = data.siteSettings?.navItems?.filter((item) => item.enabled) || [];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 glass-panel border-b border-white/10 shadow-2xl' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a href="#hero" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-accent flex items-center justify-center font-bold text-white shadow-lg transition-transform group-hover:scale-105">
              {data.profile.name.charAt(0)}
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight block text-white group-hover:text-indigo-400 transition-colors">
                {data.profile.name}
              </span>
              <span className="text-xs text-gray-400 block font-mono">
                {data.profile.location.split(',')[0]} • DEV
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 glass-card px-4 py-1.5 rounded-full border border-white/10">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="px-3.5 py-1.5 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-all flex items-center gap-1.5"
            >
              Resume <ArrowUpRight size={14} />
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-full glass-card hover:bg-white/10 text-gray-300 hover:text-white transition-all"
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={onOpenAdmin}
              className={`p-2.5 rounded-full transition-all ${
                isAuthenticated
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'glass-card hover:bg-white/10 text-gray-400 hover:text-white'
              }`}
              title={isAuthenticated ? 'CMS Admin Active' : 'CMS Admin Login'}
            >
              <Shield size={18} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-300 hover:text-white"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-300 hover:text-white glass-card"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-white/10 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-gray-200 hover:text-indigo-400 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2.5 rounded-xl bg-white/10 text-white font-medium text-xs flex items-center justify-center gap-2"
            >
              Resume PDF <ArrowUpRight size={14} />
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-accent text-white font-semibold text-xs flex items-center justify-center gap-2"
            >
              <Shield size={16} /> Admin CMS
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
