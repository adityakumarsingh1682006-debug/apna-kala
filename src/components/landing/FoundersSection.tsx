import React from 'react';
import { FOUNDER_IMAGES } from '../../constants/assets';

export const FoundersSection: React.FC = () => {
  const founders = [
    {
      name: 'Aditya Sharma',
      role: 'Founder',
      education: 'B.Com, University of Delhi',
      image: FOUNDER_IMAGES.ADITYA_SHARMA,
      alt: 'Aditya Sharma - Founder'
    },
    {
      name: 'Aditya Kr Singh',
      role: 'Founder',
      education: 'B.Com, University of Delhi',
      image: FOUNDER_IMAGES.ADITYA_KR_SINGH,
      alt: 'Aditya Kr Singh - Founder'
    },
    {
      name: 'Sneha Kumari',
      role: 'Founder',
      education: 'B.Tech CSE, GNIT',
      image: FOUNDER_IMAGES.SNEHA_KUMARI,
      alt: 'Sneha Kumari - Founder'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#88241D] bg-[#F6EAE4] px-3.5 py-1 rounded-full border border-[#EACEC1]">
            Founders
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#251D1A] mt-3 tracking-tight">
            FOUNDERS
          </h2>
          <p className="text-base sm:text-lg text-[#6B5E57] mt-3 font-serif-brand italic">
            “Three people. One belief — skills deserve opportunity.”
          </p>
        </div>

        {/* Three Founders Grid — Equal Visual Importance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 max-w-5xl mx-auto">
          {founders.map((founder) => (
            <div 
              key={founder.name}
              className="group bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-xs hover:shadow-lg hover:border-[#D4C3B3] transition-all duration-300 flex flex-col items-center text-center"
            >
              {/* Circular Portrait */}
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1.5 bg-[#FAF7F2] border-2 border-[#E8DFD3] group-hover:border-[#88241D]/40 transition-colors shadow-inner mb-6">
                <img 
                  src={founder.image} 
                  alt={founder.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
              </div>

              {/* Founder Information */}
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-bold font-display text-[#251D1A]">
                  {founder.name}
                </h3>
                
                <p className="text-xs font-bold uppercase tracking-widest text-[#88241D] bg-[#F6EAE4] px-3 py-0.5 rounded-full inline-block border border-[#EACEC1]">
                  {founder.role}
                </p>

                <p className="text-xs sm:text-sm text-[#6B5E57] font-medium pt-1">
                  {founder.education}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
