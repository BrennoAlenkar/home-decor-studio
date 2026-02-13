import { memo } from 'react';
import type { FC } from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  bgImage?: string;
}

const Header: FC<HeaderProps> = memo(({ title, subtitle, bgImage }) => {
  return (
    <div 
      className="relative py-20 bg-cover bg-center"
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : { backgroundColor: '#8B6F47' }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative container-optimized text-white text-center">
        <h1 className="heading-lg mb-4">{title}</h1>
        {subtitle && <p className="text-xl text-gray-200">{subtitle}</p>}
      </div>
    </div>
  );
});

Header.displayName = 'Header';

export default Header;
