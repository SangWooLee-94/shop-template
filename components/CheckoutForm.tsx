import React, { useState } from 'react';
import { COUNTRIES } from '../constants';
import { CheckoutFormData, CartItem } from '../types';
import { CreditCard, Globe, Lock } from 'lucide-react';
import { ImageWithLoader } from './ImageWithLoader';

interface CheckoutFormProps {
  cartItems: CartItem[];
  total: number;
  onBack: () => void;
  onPlaceOrder: (data: CheckoutFormData) => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ cartItems, total, onBack, onPlaceOrder }) => {
  const [formData, setFormData] = useState<CheckoutFormData>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: 'South Korea',
    postalCode: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      onPlaceOrder(formData);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-screen bg-clay-50">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Left: Form */}
        <div className="flex-1">
          <button onClick={onBack} className="text-sm text-gray-500 hover:text-clay-900 mb-6">&larr; Back to Shop</button>
          
          <h2 className="text-2xl font-serif mb-8">Global Checkout</h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact */}
            <section>
              <h3 className="text-sm font-medium uppercase tracking-wider mb-4 text-gray-500">Contact</h3>
              <input 
                required
                type="email" 
                name="email"
                placeholder="Email Address" 
                className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-1 focus:ring-clay-800 outline-none"
                value={formData.email}
                onChange={handleChange}
              />
            </section>

            {/* Shipping */}
            <section>
              <h3 className="text-sm font-medium uppercase tracking-wider mb-4 text-gray-500">Shipping Address</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    required
                    type="text" 
                    name="firstName"
                    placeholder="First Name" 
                    className="p-3 border border-gray-300 rounded bg-white focus:ring-1 focus:ring-clay-800 outline-none"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                  <input 
                    required
                    type="text" 
                    name="lastName"
                    placeholder="Last Name" 
                    className="p-3 border border-gray-300 rounded bg-white focus:ring-1 focus:ring-clay-800 outline-none"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
                <input 
                  required
                  type="text" 
                  name="address"
                  placeholder="Street Address" 
                  className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-1 focus:ring-clay-800 outline-none"
                  value={formData.address}
                  onChange={handleChange}
                />
                <div className="grid grid-cols-3 gap-4">
                  <input 
                    required
                    type="text" 
                    name="city"
                    placeholder="City" 
                    className="col-span-1 p-3 border border-gray-300 rounded bg-white focus:ring-1 focus:ring-clay-800 outline-none"
                    value={formData.city}
                    onChange={handleChange}
                  />
                   <div className="col-span-1 relative">
                    <select 
                      name="country"
                      className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-1 focus:ring-clay-800 outline-none appearance-none"
                      value={formData.country}
                      onChange={handleChange}
                    >
                      {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <input 
                    required
                    type="text" 
                    name="postalCode"
                    placeholder="Zip / Postal" 
                    className="col-span-1 p-3 border border-gray-300 rounded bg-white focus:ring-1 focus:ring-clay-800 outline-none"
                    value={formData.postalCode}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h3 className="text-sm font-medium uppercase tracking-wider mb-4 text-gray-500">Payment Method</h3>
              <div className="border border-gray-300 rounded overflow-hidden">
                <div 
                  className={`p-4 flex items-center gap-4 cursor-pointer border-b border-gray-200 ${paymentMethod === 'card' ? 'bg-clay-100' : 'bg-white'}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <CreditCard size={20} />
                  <span className="font-medium">Credit Card</span>
                </div>
                {paymentMethod === 'card' && (
                  <div className="p-4 bg-gray-50 space-y-4">
                    <input type="text" placeholder="Card Number" className="w-full p-3 border border-gray-300 rounded" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY" className="p-3 border border-gray-300 rounded" />
                      <input type="text" placeholder="CVC" className="p-3 border border-gray-300 rounded" />
                    </div>
                  </div>
                )}
                <div 
                  className={`p-4 flex items-center gap-4 cursor-pointer ${paymentMethod === 'paypal' ? 'bg-clay-100' : 'bg-white'}`}
                  onClick={() => setPaymentMethod('paypal')}
                >
                  <Globe size={20} />
                  <span className="font-medium">PayPal (International)</span>
                </div>
              </div>
            </section>

            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full bg-clay-900 text-white py-4 hover:bg-clay-800 transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
            >
              {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              {!isProcessing && <Lock size={16} />}
            </button>
            <p className="text-center text-xs text-gray-400">Secure, encrypted payment processing.</p>
          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="w-full lg:w-1/3 bg-white p-8 h-fit rounded shadow-sm border border-clay-100">
          <h3 className="text-lg font-serif mb-6">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex gap-4 items-center">
                <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden relative">
                    <ImageWithLoader 
                      src={item.image} 
                      alt={item.name} 
                      containerClassName="w-full h-full"
                      className="object-cover w-full h-full" 
                    />
                    <span className="absolute top-0 right-0 z-20 bg-clay-800 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-bl">
                        {item.quantity}
                    </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.category}</p>
                </div>
                <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping (Intl)</span>
              <span>$25.00</span>
            </div>
             <div className="flex justify-between text-lg font-medium pt-2">
              <span>Total</span>
              <span>${(total + 25).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};