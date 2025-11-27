import React from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Language } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (view: any) => void;
  currentView: string;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, onOpenCart, onNavigate, currentView, language, onToggleLanguage 
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const t = {
    HOME: language === 'KO' ? '홈' : 'HOME',
    SHOP: language === 'KO' ? '스토어' : 'SHOP',
    ABOUT: language === 'KO' ? '소개' : 'ABOUT',
  };

  const navClass = (view: string) => 
    `cursor-pointer text-sm tracking-widest hover:text-clay-800 transition-colors ${currentView === view ? 'border-b border-clay-800' : ''}`;

  return (
    <nav className="fixed top-0 w-full z-50 bg-clay-50/90 backdrop-blur-sm border-b border-clay-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>

        {/* Logo */}
        <div 
          className="text-2xl font-serif font-bold tracking-tighter cursor-pointer text-clay-900 absolute left-1/2 transform -translate-x-1/2 md:static md:translate-x-0"
          onClick={() => onNavigate('HOME')}
        >
          ONDO
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12 text-clay-900">
          <span className={navClass('HOME')} onClick={() => onNavigate('HOME')}>{t.HOME}</span>
          <span className={navClass('SHOP')} onClick={() => onNavigate('SHOP')}>{t.SHOP}</span>
          <span className={navClass('ABOUT')} onClick={() => onNavigate('ABOUT')}>{t.ABOUT}</span>
        </div>

        {/* Right Actions: Lang + Cart */}
        <div className="flex items-center gap-6">
          {/* Language Toggle */}
          <div className="hidden md:flex items-center gap-2 text-[10px] tracking-widest font-sans">
             <button 
               onClick={() => onToggleLanguage('KO')}
               className={`transition-colors ${language === 'KO' ? 'text-clay-900 font-bold border-b border-clay-900' : 'text-gray-400 hover:text-clay-600'}`}
             >
               KR
             </button>
             <span className="text-gray-300">|</span>
             <button 
               onClick={() => onToggleLanguage('EN')}
               className={`transition-colors ${language === 'EN' ? 'text-clay-900 font-bold border-b border-clay-900' : 'text-gray-400 hover:text-clay-600'}`}
             >
               EN
             </button>
          </div>

          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:bg-clay-100 rounded-full transition-colors"
          >
            <ShoppingBag size={20} className="text-clay-900" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-clay-800 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-clay-50 border-b border-clay-200 py-6 px-6 flex flex-col gap-6 animate-fade-in">
          <span className={navClass('HOME')} onClick={() => {onNavigate('HOME'); setIsMobileMenuOpen(false)}}>{t.HOME}</span>
          <span className={navClass('SHOP')} onClick={() => {onNavigate('SHOP'); setIsMobileMenuOpen(false)}}>{t.SHOP}</span>
          <span className={navClass('ABOUT')} onClick={() => {onNavigate('ABOUT'); setIsMobileMenuOpen(false)}}>{t.ABOUT}</span>
          
          <div className="pt-4 border-t border-clay-200 flex gap-4 text-sm tracking-widest">
             <button 
               onClick={() => {onToggleLanguage('KO'); setIsMobileMenuOpen(false)}}
               className={`${language === 'KO' ? 'text-clay-900 font-bold' : 'text-gray-400'}`}
             >
               KR
             </button>
             <button 
               onClick={() => {onToggleLanguage('EN'); setIsMobileMenuOpen(false)}}
               className={`${language === 'EN' ? 'text-clay-900 font-bold' : 'text-gray-400'}`}
             >
               EN
             </button>
          </div>
        </div>
      )}
    </nav>
  );
};