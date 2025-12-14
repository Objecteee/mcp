import React from 'react';

// Social Media Icons - from Figma assets
const imgLinkedIn = "https://www.figma.com/api/mcp/asset/d3683b1d-c73f-4028-87e5-9f4c8744a158";
const imgBehance = "https://www.figma.com/api/mcp/asset/f1c0134b-fc2f-4847-8317-7768fb58e9f3";
const imgFigma1 = "https://www.figma.com/api/mcp/asset/a802d896-8797-4beb-b0cf-2818c204fea6";
const imgFigma2 = "https://www.figma.com/api/mcp/asset/32110b05-9d00-47b2-8195-a27cbebdc392";
const imgFigma3 = "https://www.figma.com/api/mcp/asset/5beae074-604f-4fc4-8327-38a49e98b323";
const imgFigma4 = "https://www.figma.com/api/mcp/asset/9bedb99d-5020-4ebc-83dd-6d623b7670d9";
const imgFigma5 = "https://www.figma.com/api/mcp/asset/c44d2b9b-d68f-4270-b6bd-6aacd8668742";

const FileCover = () => {
  return (
    <div className="relative w-[1920px] h-[1080px] bg-[#0A0C10] overflow-hidden">
      
      {/* --- Gradient Ellipses (Background Decorations) --- */}
      {/* Ellipse 6 - Top left */}
      <div 
        className="absolute w-[883px] h-[850px] rounded-full"
        style={{
          left: '151px',
          top: '-517px',
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(229, 41, 150, 0.6) 0%, rgba(229, 41, 150, 0) 70%)',
          filter: 'blur(100px)',
          mixBlendMode: 'screen'
        }}
      />
      
      {/* Ellipse 3 - Bottom right */}
      <div 
        className="absolute w-[719px] h-[709px] rounded-full"
        style={{
          left: '1692px',
          top: '549px',
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(137, 32, 102, 0.5) 0%, rgba(137, 32, 102, 0) 70%)',
          filter: 'blur(80px)',
          mixBlendMode: 'screen'
        }}
      />
      
      {/* Ellipse 2 - Bottom center */}
      <div 
        className="absolute w-[873px] h-[819px] rounded-full"
        style={{
          left: '702px',
          top: '494px',
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(229, 41, 150, 0.4) 0%, rgba(229, 41, 150, 0) 70%)',
          filter: 'blur(90px)',
          mixBlendMode: 'screen'
        }}
      />
      
      {/* Ellipse 1 - Center top */}
      <div 
        className="absolute w-[745px] h-[727px] rounded-full"
        style={{
          left: '1243px',
          top: '-223px',
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(229, 41, 150, 0.5) 0%, rgba(229, 41, 150, 0) 70%)',
          filter: 'blur(120px)',
          mixBlendMode: 'screen'
        }}
      />

      {/* --- Main Content --- */}
      <div className="relative z-10">
        
        {/* Main Title */}
        <h1 
          className="absolute left-[66px] top-[162px] w-[582px] h-[82px]"
          style={{
            fontFamily: 'Lateef, sans-serif',
            fontWeight: 400,
            fontSize: '80px',
            lineHeight: 'normal',
            color: '#FFFFFF',
            textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
            textTransform: 'capitalize'
          }}
        >
          EchoFy Music Player
        </h1>

        {/* Subtitle */}
        <p 
          className="absolute left-[60px] top-[281px] w-[189px] h-[52px] whitespace-nowrap"
          style={{
            fontFamily: 'Acme, sans-serif',
            fontWeight: 400,
            fontSize: '32px',
            lineHeight: '1.625',
            color: '#D8D8D8',
            letterSpacing: '-0.544px'
          }}
        >
          app /web version
        </p>

        {/* Tagline text */}
        <p 
          className="absolute left-[60px] top-[343px] w-[426px] h-[86px]"
          style={{
            fontFamily: 'Acme, sans-serif',
            fontWeight: 400,
            fontSize: '20px',
            lineHeight: '1.43',
            color: '#D8D8D8',
            letterSpacing: '-0.34px'
          }}
        >
          Elevate your design projects with the rhythm of Echofy – where creativity meets melody!"
        </p>

        {/* FIGMA Label */}
        <div 
          className="absolute left-[117px] top-[567px]"
          style={{
            fontFamily: 'Acme, sans-serif',
            fontWeight: 400,
            fontSize: '24px',
            lineHeight: '1.25',
            color: '#D8D8D8',
            letterSpacing: '-0.408px'
          }}
        >
          FIGMA
        </div>

        {/* --- Social Media Section --- */}
        <div className="absolute left-[59px] top-[781px] w-[427px] h-[161px]">
          
          {/* Behance */}
          <div className="absolute left-0 top-0 flex items-center gap-[14px]">
            <div className="w-[40px] h-[40px] rounded-full bg-[#18457C] flex items-center justify-center">
              <div className="relative w-[26px] h-[28px]">
                <img alt="Behance" className="w-full h-full object-contain" src={imgBehance} />
              </div>
            </div>
            <p 
              className="text-[#D8D8D8]"
              style={{
                fontFamily: 'Acme, sans-serif',
                fontSize: '24px',
                lineHeight: '1.432',
              }}
            >
              behance.net/jais0603
            </p>
          </div>

          {/* Figma */}
          <div className="absolute left-[3px] top-[54px] flex items-center gap-[14px]">
            <div className="w-[48px] h-[48px] rounded bg-[#18457C] flex items-center justify-center p-[8px]">
              {/* Figma Icon Composite */}
              <div className="relative w-full h-full">
                <img alt="" className="absolute left-[16.67%] right-[50%] top-[66.67%] bottom-0" src={imgFigma1} style={{ width: '33.33%', height: '33.33%' }} />
                <img alt="" className="absolute left-[16.67%] right-[50%] top-[33.33%] bottom-[33.33%]" src={imgFigma2} style={{ width: '33.33%', height: '33.33%' }} />
                <img alt="" className="absolute left-[16.67%] right-[50%] top-0 bottom-[66.67%]" src={imgFigma3} style={{ width: '33.33%', height: '33.33%' }} />
                <img alt="" className="absolute left-[50%] right-[16.67%] top-0 bottom-[66.67%]" src={imgFigma4} style={{ width: '33.33%', height: '33.33%' }} />
                <img alt="" className="absolute left-[50%] right-[16.67%] top-[33.33%] bottom-[33.33%]" src={imgFigma5} style={{ width: '33.33%', height: '33.33%' }} />
              </div>
            </div>
            <p 
              className="text-[#D8D8D8]"
              style={{
                fontFamily: 'Acme, sans-serif',
                fontSize: '24px',
                lineHeight: '22px',
                letterSpacing: '-0.408px',
                textAlign: 'center'
              }}
            >
              Figma.com/@jais0603
            </p>
          </div>

          {/* LinkedIn */}
          <div className="absolute left-[3px] top-[116px] flex items-center gap-[14px]">
            <div className="w-[45px] h-[45px] bg-[#D8D8D8] flex items-center justify-center">
              <img alt="LinkedIn" className="w-full h-full object-contain" src={imgLinkedIn} />
            </div>
            <p 
              className="text-[#D8D8D8]"
              style={{
                fontFamily: 'Acme, sans-serif',
                fontSize: '24px',
                lineHeight: '1.432',
              }}
            >
              linkden.com/sakshi-jaiswal-257498227
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default FileCover;

