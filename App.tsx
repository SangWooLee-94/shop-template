import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ProductDetail } from './components/ProductDetail';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutForm } from './components/CheckoutForm';
import { About } from './components/About';
import { PRODUCTS } from './constants';
import { Product, CartItem, ViewState, CheckoutFormData, Language } from './types';
import { ArrowRight, Globe, Leaf, Package } from 'lucide-react';
import { ImageWithLoader } from './components/ImageWithLoader';

export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [language, setLanguage] = useState<Language>('EN');

  // Helper to change view smoothly
  const navigateTo = (newView: ViewState) => {
    // Scroll to top when changing views to enhance the feeling of a new page
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView(newView);
  };

  // Cart Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigateTo('CHECKOUT');
  };

  const handlePlaceOrder = (data: CheckoutFormData) => {
    console.log("Order placed:", data, cart);
    setCart([]);
    navigateTo('SUCCESS');
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('PRODUCT_DETAIL');
  };

  // Translations
  const t = {
    heroSub: language === 'KO' ? '서울에서 빚어낸' : 'Handcrafted in Seoul',
    heroTitle: language === 'KO' ? '흙과 불' : 'Earth & Fire',
    enterShop: language === 'KO' ? '입장하기' : 'Enter Shop',
    shipping: language === 'KO' ? '글로벌 배송' : 'Worldwide Shipping',
    shippingDesc: language === 'KO' ? '미국, 유럽 등 40개국 안전 배송.' : 'Safe, insured delivery to over 40 countries including US, UK, and Japan.',
    eco: language === 'KO' ? '지속가능한 흙' : 'Sustainable Clay',
    ecoDesc: language === 'KO' ? '지역에서 채취한 건강한 재료.' : 'Sourced responsibly from local regions in Korea, honoring the earth.',
    pack: language === 'KO' ? '안전한 포장' : 'Secure Packaging',
    packDesc: language === 'KO' ? '친환경 보호재를 사용한 개별 포장.' : 'Each piece is individually wrapped in eco-friendly protective materials.',
    collection: language === 'KO' ? '첫번째 컬렉션' : 'Collection 01',
    collectionSub: language === 'KO' ? '불완전함의 미학.' : 'The beauty of imperfection.',
    items: language === 'KO' ? '아이템' : 'ITEMS',
    thankYou: language === 'KO' ? '감사합니다.' : 'Thank you.',
    orderConf: language === 'KO' ? '주문이 확인되었습니다. 곧 배송 확인 이메일을 보내드립니다.' : 'Your order has been confirmed. You will receive a shipping confirmation email shortly.',
    returnHome: language === 'KO' ? '홈으로 돌아가기' : 'Return to Home'
  };

  // Views Renderers with Fade In Animation Wrapper
  const renderView = () => {
    // We key the container by view to force re-mounting and thus triggering the animation
    const containerClass = "animate-fade-in";

    switch(view) {
      case 'HOME':
        return (
          <main key="HOME" className={containerClass}>
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden">
              <div className="absolute inset-0">
                <ImageWithLoader
                  src="https://picsum.photos/seed/ceramichero/1920/1080" 
                  alt="Ceramic Workshop" 
                  containerClassName="absolute inset-0"
                  className="w-full h-full object-cover brightness-[0.85] transition-transform duration-[20s] hover:scale-105"
                  loading="eager"
                />
              </div>
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-6 text-center">
                <p className="text-sm md:text-base uppercase tracking-[0.3em] mb-4 drop-shadow-md">{t.heroSub}</p>
                <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-medium mb-8 drop-shadow-md">{t.heroTitle}</h1>
                <button 
                  onClick={() => navigateTo('SHOP')}
                  className="border border-white/60 hover:bg-white hover:text-black hover:border-white px-10 py-4 transition-all duration-500 uppercase tracking-widest text-sm backdrop-blur-sm"
                >
                  {t.enterShop}
                </button>
              </div>
            </section>

            {/* Featured Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                  <div className="flex flex-col items-center space-y-4 group">
                      <div className="p-4 rounded-full bg-clay-100 group-hover:bg-clay-200 transition-colors">
                        <Globe className="text-clay-800" size={24} />
                      </div>
                      <h3 className="font-serif text-xl">{t.shipping}</h3>
                      <p className="text-gray-500 text-sm w-3/4 leading-relaxed">{t.shippingDesc}</p>
                  </div>
                  <div className="flex flex-col items-center space-y-4 group">
                      <div className="p-4 rounded-full bg-clay-100 group-hover:bg-clay-200 transition-colors">
                        <Leaf className="text-clay-800" size={24} />
                      </div>
                      <h3 className="font-serif text-xl">{t.eco}</h3>
                      <p className="text-gray-500 text-sm w-3/4 leading-relaxed">{t.ecoDesc}</p>
                  </div>
                   <div className="flex flex-col items-center space-y-4 group">
                      <div className="p-4 rounded-full bg-clay-100 group-hover:bg-clay-200 transition-colors">
                        <Package className="text-clay-800" size={24} />
                      </div>
                      <h3 className="font-serif text-xl">{t.pack}</h3>
                      <p className="text-gray-500 text-sm w-3/4 leading-relaxed">{t.packDesc}</p>
                  </div>
              </div>
            </section>
          </main>
        );

      case 'SHOP':
        return (
          <main key="SHOP" className={`pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen ${containerClass}`}>
            <div className="flex items-end justify-between mb-12 border-b border-clay-200 pb-8">
              <div>
                 <h2 className="text-4xl font-serif text-clay-900 mb-2">{t.collection}</h2>
                 <p className="text-gray-500 font-light">{t.collectionSub}</p>
              </div>
              <div className="hidden md:block text-sm text-gray-400 tracking-widest">
                 {PRODUCTS.length} {t.items}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {PRODUCTS.map(product => (
                <div key={product.id} className="group cursor-pointer" onClick={() => handleProductClick(product)}>
                  <div className="aspect-[4/5] bg-gray-100 overflow-hidden mb-6 relative">
                    <ImageWithLoader
                      src={product.image} 
                      alt={product.name} 
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none" />
                    <button className="absolute bottom-6 right-6 bg-white/90 text-clay-900 p-4 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl z-20">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h3 className="text-xl font-serif text-clay-900 mb-1">{product.name}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">{product.category}</p>
                    </div>
                    <span className="text-clay-900 font-medium">${product.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </main>
        );

      case 'PRODUCT_DETAIL':
        return selectedProduct ? (
          <main key="PRODUCT_DETAIL"> 
             <ProductDetail 
              product={selectedProduct} 
              onBack={() => navigateTo('SHOP')} 
              onAddToCart={addToCart}
              language={language}
            />
          </main>
        ) : null;

      case 'ABOUT':
        return <main key="ABOUT"><About language={language} /></main>;

      case 'CHECKOUT':
        return (
          <main key="CHECKOUT" className={containerClass}>
            <CheckoutForm 
              cartItems={cart}
              total={cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
              onBack={() => navigateTo('SHOP')}
              onPlaceOrder={handlePlaceOrder}
            />
          </main>
        );
      
      case 'SUCCESS':
        return (
          <main key="SUCCESS" className={`min-h-screen flex flex-col items-center justify-center p-6 text-center bg-clay-50 ${containerClass}`}>
            <h2 className="text-5xl font-serif mb-6 text-clay-900">{t.thankYou}</h2>
            <p className="text-gray-600 mb-10 max-w-md text-lg font-light leading-relaxed">{t.orderConf}</p>
            <button 
              onClick={() => navigateTo('HOME')}
              className="text-clay-900 border-b border-clay-900 pb-1 hover:text-clay-600 hover:border-clay-600 transition-colors uppercase tracking-widest text-sm"
            >
              {t.returnHome}
            </button>
          </main>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-clay-50 min-h-screen font-sans selection:bg-clay-200 selection:text-clay-900">
      {view !== 'CHECKOUT' && view !== 'SUCCESS' && (
        <Navbar 
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
          onOpenCart={() => setIsCartOpen(true)}
          onNavigate={navigateTo}
          currentView={view}
          language={language}
          onToggleLanguage={setLanguage}
        />
      )}

      {renderView()}

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        language={language}
      />
    </div>
  );
}