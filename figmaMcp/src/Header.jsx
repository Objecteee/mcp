import React, { useState } from 'react';

// Assets from Figma
const LOGO_URL = "https://www.figma.com/api/mcp/asset/1bee04c3-4a41-49e6-9558-1ddf497ff816";
const ICON_ARROW = "https://www.figma.com/api/mcp/asset/8444ea68-09e1-4d2e-9509-4b79c8fe86c3";
const ICON_MENU = "https://www.figma.com/api/mcp/asset/ebc4327a-244a-4a46-841a-1a952b349408";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/0 backdrop-blur-[32px] border-b border-transparent transition-all duration-300">
      <div className="w-full px-[20px]">
        {/* Adjusted height to 60px to match design node 1:380 */}
        <div className="flex justify-between items-start h-[60px] py-[20px]">
          
          {/* --- Logo --- */}
          <div className="relative shrink-0 aspect-[122/20] h-[20px]">
            <img 
              alt="Aetherfield company logo" 
              className="block w-full h-full object-contain" 
              src={LOGO_URL} 
            />
          </div>

          {/* --- Desktop Navigation --- */}
          <div className="hidden md:flex gap-[20px] items-center">
            {['Product', 'Journal', 'About', 'Careers'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="font-['Radio_Canada_Big'] font-medium text-[16px] leading-[1.2] text-black hover:opacity-70 transition-opacity"
              >
                {item}
              </a>
            ))}
            
            {/* Desktop CTA (Link style) */}
            <div className="flex items-center gap-[4px] cursor-pointer hover:opacity-70 transition-opacity ml-2">
              <span className="font-['Radio_Canada_Big'] font-medium text-[16px] leading-[1.2] text-black">
                Get started
              </span>
              <div className="w-[9px] h-[11px] rotate-[270deg]">
                <img src={ICON_ARROW} alt="arrow" className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* --- Mobile Menu Button --- */}
          <button 
            className="md:hidden block w-[24px] h-[24px] cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <img src={ICON_MENU} alt="Menu" className="w-full h-full" />
          </button>
        </div>
      </div>

      {/* --- Mobile Menu Overlay --- */}
      {isMenuOpen && (
        <div className="absolute top-[60px] left-0 w-full h-screen bg-white px-[20px] pb-[40px] flex flex-col gap-[24px] z-40 overflow-y-auto">
          <div className="flex flex-col w-full">
            {['Product', 'Journal', 'About', 'Careers'].map((item, index) => (
              <div 
                key={item} 
                className={`py-[24px] flex items-center w-full border-[#DBE0EC] ${index !== 0 ? 'border-t' : ''}`}
              >
                <a 
                  href="#" 
                  className="font-['Radio_Canada_Big'] font-medium text-[40px] leading-none tracking-[-1.2px] text-black w-full"
                >
                  {item}
                </a>
              </div>
            ))}
          </div>
          
          <button className="w-full bg-black text-white p-[16px] flex items-center justify-center gap-[10px]">
            <span className="font-['Geist_Mono'] font-medium text-[20px] leading-none text-white">
              Get started
            </span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;
