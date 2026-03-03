import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Notícias', path: '/noticias' },
    { name: 'Charges', path: '/charges' },
    { name: 'Denúncia', path: '/denunciar' },
    { name: 'Nota de Esclarecimento', path: '/nota-esclarecimento' },
  ];

  return (
    <header className="bg-theme-gradient text-white shadow-lg sticky top-0 z-50 transition-all duration-300 border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24">
          {/* Logo & Tagline */}
          <Link to="/" className="flex flex-col justify-center hover:opacity-90 transition-opacity z-10">
            <div className="text-3xl md:text-4xl font-extrabold tracking-tight leading-none">
              Sertão Diário
            </div>
            <div className="text-blue-200 text-sm md:text-base font-medium tracking-wide mt-1">
              Notícias em Tempo Real
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 z-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path} 
                className={`px-3 py-2 rounded-lg transition-all font-semibold text-sm uppercase tracking-wider ${
                  location.pathname === link.path 
                    ? 'bg-white/20 text-white' 
                    : 'hover:text-blue-200 hover:bg-white/10'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated && (
              <div className="flex items-center space-x-3 ml-2 pl-4 border-l border-white/20">
                <Link to="/admin">
                  <Button variant="outline" size="sm" className="bg-white/10 text-white hover:bg-white hover:text-[#003366] border-white/30 backdrop-blur-sm transition-all">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Button 
                  onClick={handleLogout}
                  variant="outline" 
                  size="sm"
                  className="bg-red-500/20 text-white hover:bg-red-500 hover:text-white border-red-500/50 backdrop-blur-sm transition-all"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair
                </Button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors z-10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-white/10 animate-in slide-in-from-top-2">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg transition-colors font-semibold text-white ${
                    location.pathname === link.path ? 'bg-white/20' : 'hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              {isAuthenticated && (
                <div className="pt-4 mt-2 border-t border-white/10 flex flex-col space-y-2">
                  <Link 
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 bg-white/10 text-white hover:bg-white hover:text-[#003366] rounded-lg transition-colors font-semibold flex items-center justify-center"
                  >
                    <LayoutDashboard className="w-5 h-5 mr-2" />
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-3 bg-red-500/20 text-white hover:bg-red-500 rounded-lg transition-colors font-semibold flex items-center justify-center"
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    Sair
                  </button>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;