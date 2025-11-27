import React from 'react';
import { Language } from '../types';
import { ImageWithLoader } from './ImageWithLoader';

interface AboutProps {
  language: Language;
}

export const About: React.FC<AboutProps> = ({ language }) => {
  const content = {
    EN: {
      subtitle: 'The temperature of life.',
      title1: 'Philosophy',
      desc1_1: '"Ondo" (온도) means temperature in Korean. We believe that every object carries its own warmth—a warmth transferred from the hands of the maker to the daily rituals of the user.',
      desc1_2: 'In a world of mass production, we celebrate the slight imperfections that prove humanity. Our ceramics are not just vessels; they are moments of stillness in a chaotic world.',
      title2: 'Craftsmanship',
      desc2_1: 'Our studio is located in the quiet hills of Icheon, a historic center of Korean pottery. We use locally sourced mountain clay and natural glazes derived from wood ash and minerals.',
      desc2_2: 'Each piece undergoes a rigorous process of shaping, drying, and multiple firings, taking weeks to complete. The result is pottery that feels grounded, durable, and eternally beautiful.',
      quote: '"We shape clay into a pot, but it is the emptiness inside that holds whatever we want."'
    },
    KO: {
      subtitle: '삶의 온도.',
      title1: '철학',
      desc1_1: '"온도(Ondo)"는 사물이 가진 고유의 따뜻함을 의미합니다. 우리는 만드는 이의 손길에서 사용자의 일상으로 전해지는 온기를 믿습니다.',
      desc1_2: '대량 생산의 시대에서 우리는 인간미를 증명하는 미세한 불완전함을 사랑합니다. 우리의 도자기는 단순한 그릇이 아닌, 혼란스러운 세상 속 고요한 쉼표입니다.',
      title2: '장인정신',
      desc2_1: '우리의 스튜디오는 한국 도자기의 역사적 중심지인 이천의 조용한 언덕에 위치해 있습니다. 지역의 산 백토와 나무 재, 광물에서 얻은 천연 유약을 사용합니다.',
      desc2_2: '각 작품은 성형, 건조, 그리고 수차례의 소성을 거쳐 완성되기까지 수주가 걸립니다. 그 결과물은 단단하고, 깊이 있으며, 영원히 아름다운 도자기가 됩니다.',
      quote: '"진흙을 빚어 그릇을 만들지만, 그 쓰임은 그릇 안의 비어있음에 있다."'
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen pt-20 bg-clay-50 animate-fade-in">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        
        {/* Header */}
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-serif font-medium text-clay-900 mb-6">ONDO</h1>
          <p className="text-lg md:text-xl text-gray-500 tracking-wide font-light">{t.subtitle}</p>
        </div>

        {/* Content Section 1 */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 mb-32 items-center">
          <div className="w-full md:w-1/2">
             <ImageWithLoader
               src="https://picsum.photos/seed/potteryhands/800/1000" 
               alt="Hands molding clay" 
               containerClassName="w-full h-[600px] rounded-sm overflow-hidden"
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
             />
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h2 className="text-3xl font-serif text-clay-900">{t.title1}</h2>
            <p className="text-gray-600 leading-relaxed font-light text-lg">
              {t.desc1_1}
            </p>
            <p className="text-gray-600 leading-relaxed font-light text-lg">
              {t.desc1_2}
            </p>
          </div>
        </div>

        {/* Content Section 2 */}
        <div className="flex flex-col md:flex-row-reverse gap-12 md:gap-24 items-center">
          <div className="w-full md:w-1/2">
             <ImageWithLoader
               src="https://picsum.photos/seed/kiln/800/800" 
               alt="Kiln firing" 
               containerClassName="w-full h-[500px] rounded-sm overflow-hidden"
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
             />
          </div>
          <div className="w-full md:w-1/2 space-y-8 text-right md:text-left">
            <h2 className="text-3xl font-serif text-clay-900">{t.title2}</h2>
            <p className="text-gray-600 leading-relaxed font-light text-lg">
              {t.desc2_1}
            </p>
            <p className="text-gray-600 leading-relaxed font-light text-lg">
              {t.desc2_2}
            </p>
          </div>
        </div>

        {/* Footer Quote */}
        <div className="mt-32 text-center border-t border-clay-200 pt-16">
          <p className="font-serif italic text-2xl text-clay-800">
            {t.quote}
          </p>
        </div>
      </div>
    </div>
  );
};