import React from 'react';
import { CartItem, Language } from '../types';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { ImageWithLoader } from './ImageWithLoader';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  language: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout, language 
}) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const t = {
    title: language === 'KO' ? '나의 컬렉션' : 'Your Collection',
    empty: language === 'KO' ? '장바구니가 비어있습니다' : 'Your cart is empty',
    continue: language === 'KO' ? '쇼핑 계속하기' : 'Continue Shopping',
    subtotal: language === 'KO' ? '소계' : 'Subtotal',
    checkout: language === 'KO' ? '결제하기' : 'Checkout',
    note: language === 'KO' ? '배송비와 세금은 결제 시 계산됩니다.' : 'Shipping & taxes calculated at checkout.'
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-[2px] transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 z-[70] h-full w-full md:w-[450px] bg-clay-50 shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="p-6 border-b border-clay-200 flex items-center justify-between">
            <h2 className="text-xl font-serif">{t.title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-clay-200 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                <span className="text-lg">{t.empty}</span>
                <button onClick={onClose} className="underline hover:text-clay-800">{t.continue}</button>
              </div>
            ) : (
              cartItems.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-24 bg-gray-200 flex-shrink-0 relative">
                    <ImageWithLoader 
                      src={item.image} 
                      alt={item.name} 
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-medium text-clay-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">${item.price}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-clay-300 rounded-md">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2 py-1 hover:bg-clay-200"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-2 text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2 py-1 hover:bg-clay-200"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-clay-200 bg-white">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">{t.subtotal}</span>
                <span className="text-xl font-medium">${total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-400 mb-4 text-center">{t.note}</p>
              <button 
                onClick={onCheckout}
                className="w-full bg-clay-900 text-white py-4 hover:bg-clay-800 transition-colors uppercase tracking-widest text-sm"
              >
                {t.checkout}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};