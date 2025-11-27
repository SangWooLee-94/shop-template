import React, { useState, useEffect } from 'react';
import { Product, Language } from '../types';
import { Sparkles, Send, ArrowLeft } from 'lucide-react';
import { askCurator } from '../services/geminiService';
import { ImageWithLoader } from './ImageWithLoader';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  language: Language;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart, language }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const t = {
    back: language === 'KO' ? '뒤로' : 'BACK',
    add: language === 'KO' ? '컬렉션에 추가' : 'ADD TO COLLECTION',
    ask: language === 'KO' ? '큐레이터에게 질문하기' : 'Ask the Curator',
    specs: language === 'KO' ? '제품 상세' : 'Specifications',
    placeholder: language === 'KO' ? '질문을 입력하세요...' : 'Type your question...',
    prompt: language === 'KO' ? '이 작품의 질감, 유래, 관리법에 대해 질문해보세요.' : 'Have specific questions about the texture, origin, or care instructions?',
    aiThinking: language === 'KO' ? '답변 생성 중...' : 'The curator is thinking...',
    descriptionInfo: language === 'KO' 
      ? '이 작품은 세상에 단 하나뿐입니다. 독특한 소성 과정으로 인해 완전히 동일한 제품은 없습니다. 거칠지만 정제된 질감은 사용할수록 깊이를 더해갑니다.'
      : 'This piece is one of a kind. The unique firing process ensures that no two items are exactly alike. The texture is raw yet refined, designed to age beautifully with use.'
  };

  // Scroll to top when product loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  const handleAsk = async () => {
    if (!question.trim()) return;
    
    const userQ = question;
    setQuestion('');
    setChatHistory(prev => [...prev, { role: 'user', text: userQ }]);
    setIsLoading(true);

    const context = `Product: ${product.name}, Material: ${product.details.join(', ')}. Description: ${product.description}. Language Preference: ${language === 'KO' ? 'Korean' : 'English'}`;
    const answer = await askCurator(userQ, context);

    setChatHistory(prev => [...prev, { role: 'ai', text: answer || "No response." }]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-clay-50 animate-fade-in pt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
        
        {/* Left: Sticky Image Section */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-[calc(100vh-5rem)] md:sticky md:top-20 bg-gray-100 overflow-hidden">
          <div className="relative w-full h-full group">
            <ImageWithLoader
              src={product.image} 
              alt={product.name} 
              containerClassName="w-full h-full"
              className="w-full h-full object-cover transition-transform duration-[2s] ease-in-out group-hover:scale-110"
              loading="eager"
            />
            <button 
                onClick={onBack}
                className="absolute top-6 left-6 z-20 flex items-center gap-2 text-white/80 hover:text-white bg-black/20 hover:bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full transition-all"
            >
                <ArrowLeft size={16} />
                <span className="text-sm uppercase tracking-widest">{t.back}</span>
            </button>
          </div>
        </div>

        {/* Right: Scrollable Content Section */}
        <div className="w-full md:w-1/2 min-h-[calc(100vh-5rem)] p-8 md:p-20 flex flex-col bg-clay-50">
          
          <div className="mb-4 text-clay-800 uppercase tracking-[0.2em] text-xs font-medium">{product.category}</div>
          <h1 className="text-5xl font-serif font-medium text-clay-900 mb-6">{product.name}</h1>
          <p className="text-3xl font-light text-clay-900 mb-12">${product.price}</p>
          
          <div className="space-y-8 mb-16">
            <p className="text-gray-600 leading-loose text-lg font-light">
              {product.description}
            </p>
            <p className="text-gray-600 leading-loose text-lg font-light">
               {t.descriptionInfo}
            </p>
          </div>

          <div className="mb-12 space-y-4 border-t border-b border-clay-200 py-8">
            <h3 className="font-serif text-lg mb-4">{t.specs}</h3>
            {product.details.map((detail, idx) => (
              <div key={idx} className="flex gap-4 text-sm text-gray-600">
                <span className="w-2 h-2 rounded-full bg-clay-300 mt-1.5"></span>
                {detail}
              </div>
            ))}
          </div>

          {/* Action Area */}
          <div className="space-y-6 mt-auto">
            <button 
              onClick={() => onAddToCart(product)}
              className="w-full bg-clay-900 text-white py-5 px-6 hover:bg-clay-800 transition-all duration-300 tracking-[0.2em] uppercase text-sm shadow-lg hover:shadow-xl"
            >
              {t.add}
            </button>

            {/* AI Curator */}
            <div className="border border-clay-200 rounded-lg p-6 bg-white/50 transition-colors hover:bg-white">
               <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => setChatOpen(!chatOpen)}>
                 <Sparkles size={18} className="text-clay-600" />
                 <span className="font-serif text-clay-900">{t.ask}</span>
               </div>
               
               {chatOpen ? (
                 <div className="space-y-4">
                   <div className="max-h-60 overflow-y-auto space-y-3 mb-2 no-scrollbar">
                     {chatHistory.length === 0 && (
                       <p className="text-sm text-gray-400 italic">"How do I care for this glaze?"</p>
                     )}
                     {chatHistory.map((msg, idx) => (
                       <div key={idx} className={`text-sm p-3 rounded-lg leading-relaxed ${msg.role === 'user' ? 'bg-clay-100 ml-auto max-w-[85%] text-clay-900' : 'bg-gray-100 mr-auto max-w-[90%] text-gray-700'}`}>
                         {msg.text}
                       </div>
                     ))}
                     {isLoading && <div className="text-xs text-gray-400 animate-pulse pl-2">{t.aiThinking}</div>}
                   </div>
                   <div className="flex gap-2 pt-2 border-t border-clay-100">
                     <input 
                       type="text" 
                       value={question}
                       onChange={(e) => setQuestion(e.target.value)}
                       onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                       placeholder={t.placeholder}
                       className="flex-1 text-sm bg-transparent focus:outline-none text-clay-800 placeholder-gray-400"
                     />
                     <button onClick={handleAsk} disabled={isLoading} className="hover:bg-clay-100 p-2 rounded-full transition-colors">
                       <Send size={18} className="text-clay-800" />
                     </button>
                   </div>
                 </div>
               ) : (
                 <p className="text-sm text-gray-500 font-light cursor-pointer hover:text-clay-800 transition-colors" onClick={() => setChatOpen(true)}>
                   {t.prompt}
                 </p>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};