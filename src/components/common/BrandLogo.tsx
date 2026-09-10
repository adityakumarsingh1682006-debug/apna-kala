import React from 'react';
import { APNI_KALA_LOGO_URL } from '../../constants/assets';

interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  className = '', 
  showTagline = false,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-14 w-auto'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img 
        src={APNI_KALA_LOGO_URL} 
        alt="Apni Kala - Work That Comes Home" 
        referrerPolicy="no-referrer"
        className={`${sizeClasses[size]} object-contain rounded-lg`}
      />
      {showTagline && (
        <span className="hidden sm:inline-block text-[11px] font-semibold tracking-wider uppercase text-[#C85A32] bg-[#F6EAE4] px-2.5 py-1 rounded-full border border-[#EACEC1]">
          Work That Comes Home
        </span>
      )}
    </div>
  );
};
