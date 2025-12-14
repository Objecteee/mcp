import React from 'react';

// Assets from Figma
const HERO_IMAGE_URL = "https://www.figma.com/api/mcp/asset/d6bb92f3-0b27-4dbc-93f3-a879f13d0533";
const FEATURES_IMAGE_URL = "https://www.figma.com/api/mcp/asset/3cb178a3-b101-46ef-b73d-e62c79088891";

const ButtonPrimary = ({ label = "Request a demo", className = "" }) => (
  <button className={`bg-black flex items-center justify-center gap-[10px] p-[16px] cursor-pointer hover:opacity-90 transition-opacity ${className}`}>
    <div className="w-[4px] h-[4px] bg-white shrink-0" />
    <span className="font-['Geist_Mono'] font-medium text-[14px] leading-none text-white">
      {label}
    </span>
  </button>
);

const FeatureItem = ({ number, title, description, isLast = false }) => (
  <ul className={`border-[#dbe0ec] border-solid border-t flex flex-col gap-[16px] items-start px-0 py-[24px] w-full ${isLast ? 'border-b' : ''}`}>
    <li className="flex gap-[16px] items-start leading-none p-0 w-full justify-between">
      <h2 className="font-['Radio_Canada_Big'] font-medium text-[20px] text-black tracking-[-0.4px]">
        {title}
      </h2>
      <p className="font-['Geist_Mono'] font-normal text-[#6c6c6c] text-[14px] text-right">
        {number}
      </p>
    </li>
    <li className="block font-['Source_Serif_Pro'] font-normal text-[20px] text-black tracking-[-0.8px] leading-[1.2]">
      {description}
    </li>
  </ul>
);

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center relative w-full isolate">
      {/* Background Gradient */}
      {/* Design node 1:267 specifies height 808.35px */}
      <div 
        className="absolute top-0 left-0 w-full -z-10"
        style={{
          height: '808px', 
          background: 'linear-gradient(180deg, #A8D3FF 0%, #FFF4DF 100%)'
        }}
      />

      {/* --- Intro Section --- */}
      {/* Matches Intro section 1:268 spacing and layout */}
      <header className="flex flex-col gap-[56px] items-center pb-0 pt-[140px] px-[20px] w-full max-w-[1280px]">
        <div className="flex flex-col gap-[32px] items-center max-w-[1030px] w-full">
          
          {/* Header Text Group */}
          <div className="flex flex-col gap-[16px] items-center text-center text-black w-full">
            <div className="flex flex-col items-center leading-none text-[48px] md:text-[80px]">
              <h1 className="font-['Source_Serif_Pro'] font-normal tracking-[-1.5px] md:tracking-[-3.2px]">
                Sustainability insights,
              </h1>
              <h2 className="font-['Radio_Canada_Big'] font-normal tracking-[-2px] md:tracking-[-4px]">
                built for business
              </h2>
            </div>
            <p className="font-['Source_Serif_Pro'] font-normal text-[18px] md:text-[20px] leading-[1.2] tracking-[-0.5px] md:tracking-[-0.8px] max-w-[800px]">
              Track impact, reduce emissions, and accelerate progress—with clarity and confidence.
            </p>
          </div>

          {/* Button Row */}
          <div className="flex flex-col md:flex-row gap-[16px] items-center">
            <ButtonPrimary className="w-full md:w-auto" />
            <ButtonPrimary label="Explore the platform" className="w-full md:w-auto" />
          </div>
        </div>

        {/* Hero Image */}
        {/* Design node 1:278: 960x608, y=466. Gradient ends at 808, creating the cutoff effect. */}
        <div className="relative w-full max-w-[960px] aspect-[960/608] rounded-[24px] border-[2px] border-black overflow-hidden shrink-0 bg-white shadow-sm">
          <img 
            src={HERO_IMAGE_URL} 
            alt="Sustainability Dashboard" 
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
          />
        </div>
      </header>

      {/* --- Features Section --- */}
      {/* Design node 1:279: py-120px. Content max width 1240px (1280 - 40) */}
      <main className="flex flex-col gap-[40px] items-center px-[20px] py-[120px] w-full max-w-[1280px]">
        <h2 className="font-['Radio_Canada_Big'] font-medium leading-none max-w-[612px] text-[32px] md:text-[40px] text-black text-center tracking-[-1.2px]">
          Everything you need to measure, model, and act on sustainability
        </h2>
        
        {/* Content Container: gap 40px, max width 1240px */}
        <div className="flex flex-col lg:flex-row gap-[40px] items-center w-full max-w-[1240px]">
          {/* Feature Image - 693x502 */}
          <div className="relative w-full lg:w-[693px] aspect-[693/502] shrink-0">
            <img 
              src={FEATURES_IMAGE_URL} 
              alt="UI card displaying data" 
              className="absolute inset-0 w-full h-full object-cover rounded-xl" 
            />
          </div>

          {/* Feature List - Width ~507px (flex-1 in layout) */}
          <div className="flex flex-col gap-[24px] items-start w-full lg:flex-1">
            <div className="flex flex-col items-start w-full">
              <FeatureItem 
                number="001" 
                title="Track" 
                description="Emissions, energy, and waste across your value chain" 
              />
              <FeatureItem 
                number="002" 
                title="Model" 
                description="Forecast performance and goal alignment" 
              />
              <FeatureItem 
                number="003" 
                title="Report" 
                description="Generate ESG disclosures, automate frameworks" 
              />
              <FeatureItem 
                number="004" 
                title="Act" 
                description="Surface insights and operational next steps" 
                isLast={true}
              />
            </div>
            <ButtonPrimary label="Explore features" className="w-full md:w-auto" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default HeroSection;
