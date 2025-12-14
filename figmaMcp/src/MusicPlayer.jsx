import React, { useState } from 'react';

const imgPlaylistImage = "https://www.figma.com/api/mcp/asset/003a12be-d233-4455-b055-42f128bfdd21";
const imgPlaylistImage1 = "https://www.figma.com/api/mcp/asset/e40ab5bf-bca6-42d0-b949-10259cf0e89a";
const imgPlaylistImage2 = "https://www.figma.com/api/mcp/asset/74f08971-5f19-4963-9710-1270db3f5d11";
const imgPlaylistImage3 = "https://www.figma.com/api/mcp/asset/f212e487-864f-4130-91aa-d35eb503d012";
const imgPlaylistImage4 = "https://www.figma.com/api/mcp/asset/a00f45b1-d6c8-48d1-8026-6e623571da52";
const imgPlaylistImage5 = "https://www.figma.com/api/mcp/asset/29b47ad8-1aa4-48fc-b3af-0834a183af68";
const img2 = "https://www.figma.com/api/mcp/asset/965bbc55-d081-45d2-bcd8-f63c34319497";
const img3 = "https://www.figma.com/api/mcp/asset/5c3af714-f89a-47f9-b9c2-fd3acfce477e";
const img4 = "https://www.figma.com/api/mcp/asset/19b119a5-5c66-4ccc-bcda-5c56b5f5bb10";
const imgMichael = "https://www.figma.com/api/mcp/asset/ce50a888-cf5c-4940-9a14-229c6c4ca0f1";
const imgVector = "https://www.figma.com/api/mcp/asset/0b134a0a-14ea-4d5b-8663-f6ef911946aa";
const imgVector1 = "https://www.figma.com/api/mcp/asset/ad5d79bf-0ff7-49fc-8034-d0db20f35900";
const imgVector2 = "https://www.figma.com/api/mcp/asset/f976beb9-7e10-4a20-8f7d-87a96832b660";
const imgVector3 = "https://www.figma.com/api/mcp/asset/e8f12c51-8148-455f-82be-0e5a501258a2";
const imgVector4 = "https://www.figma.com/api/mcp/asset/dba41a67-fcd7-4e97-b716-1a2dcc2e5fbe";
const imgPlaylists = "https://www.figma.com/api/mcp/asset/890486de-4824-41fd-ab8c-7597b3e958d2";
const imgVector5 = "https://www.figma.com/api/mcp/asset/df754b59-da8b-470e-ad1d-449293505a7d";
const imgDailyMix = "https://www.figma.com/api/mcp/asset/8d6ceedc-5502-4564-8986-967fba018896";
const img = "https://www.figma.com/api/mcp/asset/8972e3ca-4864-4b0c-8e7c-6d8328c087e7";
const img1 = "https://www.figma.com/api/mcp/asset/4f935762-0b04-4f41-aadc-07d3df6f9bcf";
const imgVector6 = "https://www.figma.com/api/mcp/asset/31b2c07d-1c16-40d4-9294-9dbde590a978";
const imgLogOut = "https://www.figma.com/api/mcp/asset/37442889-581a-45aa-8d66-bf6b4f3dcd5d";
const imgOptions = "https://www.figma.com/api/mcp/asset/10819b6f-3ca8-4a27-b245-4499f625527b";
const imgVector7 = "https://www.figma.com/api/mcp/asset/f25ddbc7-95fa-4180-9969-2010e6ca35db";
const imgVector8 = "https://www.figma.com/api/mcp/asset/18df371e-fe59-407f-8017-4087187d5b11";
const imgVector9 = "https://www.figma.com/api/mcp/asset/e0901ef3-c695-4f74-8f80-1b22b09716c9";
const imgVector10 = "https://www.figma.com/api/mcp/asset/d6ac593d-ab4f-4b0a-b008-110808557ce1";
const imgGroup = "https://www.figma.com/api/mcp/asset/df2dc7f6-531b-4dd6-90b7-dc6b8382a2d5";

function DislikeIcon({ className }) {
  return <div className={className} data-name="Dislike Icon" />;
}

function SettingsIcon({ className }) {
  return (
    <div className={className} data-name="Settings Icon">
      <div className="absolute inset-[4.17%_4.43%]" data-name="Vector">
        <img alt="" className="block max-w-none size-full" src={imgVector} />
      </div>
    </div>
  );
}

// Mobile-friendly navigation item component
const NavItem = ({ icon, label, isActive = false }) => (
  <div className={`flex items-center gap-4 cursor-pointer p-2 rounded-lg transition-colors ${isActive ? 'text-red-500 bg-red-50' : 'text-[#333] hover:bg-gray-100'}`}>
    <div className={`w-6 h-6 flex items-center justify-center ${isActive ? 'text-red-500' : 'text-gray-600'}`}>
      <img src={icon} alt="" className="w-full h-full object-contain" />
    </div>
    <span className={`font-['Poppins'] text-lg ${isActive ? 'font-bold' : 'font-normal'}`}>{label}</span>
  </div>
);

// Song row component for better structure
const SongRow = ({ number, title, plays, time, album, image }) => (
  <div className="grid grid-cols-[30px_50px_1fr] md:grid-cols-[40px_60px_3fr_1fr] lg:grid-cols-[40px_60px_3fr_2fr_1fr_2fr] gap-4 items-center hover:bg-gray-50 p-2 rounded-lg group">
    <div className="text-center font-['Poppins'] text-[#333]">{number}</div>
    <div className="w-[50px] h-[50px] rounded overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="font-['Poppins'] text-[#333] font-medium truncate">{title}</div>
    <div className="hidden lg:block font-['Poppins'] text-[#333] text-center">{plays}</div>
    <div className="hidden md:block font-['Poppins'] text-[#333] text-center">{time}</div>
    <div className="hidden lg:block font-['Poppins'] text-[#333] truncate">{album}</div>
  </div>
);

export default function MusicPlayer() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-white min-h-screen w-full flex flex-col md:flex-row overflow-x-hidden font-['Poppins']">
      
      {/* Mobile Header */}
      <div className="md:hidden flex justify-between items-center p-4 bg-white sticky top-0 z-50 border-b">
        <div className="font-bold text-xl">MusicPlayer</div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-black transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-black transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-black transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Left Sidebar Navigation */}
      <div className={`
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 
        fixed md:relative 
        top-[60px] md:top-0 
        left-0 
        w-64 md:w-72 
        h-[calc(100vh-60px)] md:h-screen 
        bg-white 
        z-40 
        transition-transform duration-300 ease-in-out
        overflow-y-auto
        border-r border-gray-100
        p-6 md:pl-10 md:pt-10
        flex flex-col gap-8
      `}>
        {/* Menu Section */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[#4b4b4b] text-sm font-bold uppercase tracking-wider mb-2">Menu</h3>
          <NavItem icon={imgVector1} label="Home" isActive={true} />
          <NavItem icon={imgVector2} label="Trends" />
          <NavItem icon={imgVector3} label="Library" />
          <NavItem icon={imgVector4} label="Discover" />
        </div>

        {/* Discover Section */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[#cfc5c5] text-sm font-bold uppercase tracking-wider mb-2">Discover</h3>
          <NavItem icon={imgPlaylists} label="Playlists" />
          <NavItem icon={imgVector5} label="Podcasts" />
          <NavItem icon={imgDailyMix} label="Daily Mix" />
        </div>

        {/* Collection Section */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[#cfc5c5] text-sm font-bold uppercase tracking-wider mb-2">Your Collection</h3>
          <NavItem icon={img} label="Liked Songs" />
          <NavItem icon={img1} label="Favorite Artists" />
          <NavItem icon={imgVector6} label="Local" />
        </div>
        
        {/* General Section */}
        <div className="flex flex-col gap-4 mt-auto">
          <h3 className="text-[#cfc5c5] text-sm font-bold uppercase tracking-wider mb-2">General</h3>
          <NavItem icon={imgVector} label="Settings" />
          <NavItem icon={imgLogOut} label="Log Out" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* Top Navigation Bar */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm px-6 py-4 md:px-12 md:py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex gap-8 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {['Music', 'Podcast', 'Live', 'Radio'].map((item, idx) => (
              <span key={item} className={`text-lg font-bold cursor-pointer whitespace-nowrap ${idx === 0 ? 'text-[#333]' : 'text-gray-400 hover:text-[#333]'}`}>
                {item}
              </span>
            ))}
          </div>
          
          <div className="relative w-full md:w-[400px] lg:w-[500px]">
            <input 
              type="text" 
              placeholder="Michael Jackson" 
              className="w-full h-[50px] pl-6 pr-12 rounded-full border border-[#333] focus:outline-none focus:ring-1 focus:ring-black placeholder-gray-500"
            />
            <div className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5">
              <img src={imgVector10} alt="Search" className="w-full h-full" />
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 md:px-12 pb-20">
          
          {/* Artist Hero Card */}
          <div className="relative w-full aspect-[16/10] md:aspect-[2.5/1] rounded-[40px] overflow-hidden mb-12 group">
            {/* Background Image/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#A41045] to-[#5C0A27]">
               {/* Fallback gradient if image fails, or use real image here */}
               <div className="absolute right-0 bottom-0 h-[110%] w-[50%] opacity-80 mix-blend-overlay">
                  <img src={imgMichael} alt="Michael Jackson" className="w-full h-full object-cover object-top mask-image-gradient" />
               </div>
            </div>
            
            {/* Content Overlay */}
            <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 text-white">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-6 h-6 bg-white rounded-full p-1 flex items-center justify-center">
                   <img src={imgGroup} alt="" className="w-full h-full" />
                </div>
                <span className="text-sm md:text-lg">Verified Artist</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">Michael Jackson</h1>
              <p className="text-base md:text-xl opacity-90">27.852.501 monthly listeners</p>
            </div>
          </div>

          {/* Popular Songs Section */}
          <div className="w-full max-w-[900px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#0d2621]">Popular</h2>
              <button className="text-[#333] font-semibold hover:text-gray-600">See All</button>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-[30px_50px_1fr] md:grid-cols-[40px_60px_3fr_1fr] lg:grid-cols-[40px_60px_3fr_2fr_1fr_2fr] gap-4 mb-4 text-[#575757] font-bold text-sm uppercase px-2">
              <div className="text-center">#</div>
              <div></div> {/* Image spacer */}
              <div>Title</div>
              <div className="hidden lg:block text-center">Playing</div>
              <div className="hidden md:block text-center">Time</div>
              <div className="hidden lg:block">Album</div>
            </div>

            {/* Song Rows */}
            <div className="flex flex-col gap-2">
              <SongRow number="1" title="Billie Jean" plays="1.040.811.084" time="4:53" album="Thriller 25 Super Deluxe Edition" image={img2} />
              <SongRow number="2" title="Beat It" plays="643.786.045" time="4:18" album="Thriller 25 Super Deluxe Edition" image={img2} />
              <SongRow number="3" title="Smooth Criminal" plays="407.234.004" time="4:17" album="Thriller 25 Super Deluxe Edition" image={img3} />
              <SongRow number="4" title="Don't Stop 'Til You Get Enough" plays="316.391.952" time="6:05" album="Off the Wall" image={img4} />
              <SongRow number="5" title="Rock with You" plays="268.187.218" time="3:40" album="Off the Wall" image={img4} />
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Notifications & Recent Playlists */}
      {/* Hidden on mobile/tablet, shown on large screens */}
      <div className="hidden xl:flex w-[350px] bg-[#222] text-white flex-col p-8 gap-10 overflow-y-auto shrink-0">
        
        {/* Notifications */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Notifications</h3>
            <button><img src={imgOptions} alt="options" className="w-5 h-5 opacity-70" /></button>
          </div>
          
          <div className="flex flex-col gap-4">
             {/* Notification Items */}
             <div className="flex gap-4 items-center group cursor-pointer">
               <div className="w-[60px] h-[60px] bg-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <img src={imgVector7} alt="" className="w-6 h-6" />
               </div>
               <div>
                 <p className="font-bold text-lg">Playlist Added</p>
                 <p className="text-sm text-gray-400">200 songs</p>
               </div>
             </div>

             <div className="flex gap-4 items-center group cursor-pointer">
               <div className="w-[60px] h-[60px] bg-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <img src={imgVector8} alt="" className="w-6 h-6" />
               </div>
               <div>
                 <p className="font-bold text-lg">Playlist Shared</p>
                 <p className="text-sm text-gray-400">To 8 users</p>
               </div>
             </div>

             <div className="flex gap-4 items-center group cursor-pointer">
               <div className="w-[60px] h-[60px] bg-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <img src={imgVector9} alt="" className="w-6 h-6" />
               </div>
               <div>
                 <p className="font-bold text-lg">New music</p>
                 <p className="text-sm text-gray-400">Beat It - Michael Jackson</p>
               </div>
             </div>
          </div>
        </div>

        {/* Recent Playlists */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Recent Playlists</h3>
            <button><img src={imgOptions} alt="options" className="w-5 h-5 opacity-70" /></button>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
             {[
               { img: imgPlaylistImage, title: "Doing the..." },
               { img: imgPlaylistImage1, title: "To Relax" },
               { img: imgPlaylistImage2, title: "Pop World" },
               { img: imgPlaylistImage3, title: "Electric Pop" },
               { img: imgPlaylistImage4, title: "Summer" },
               { img: imgPlaylistImage5, title: "Sounds..." }
             ].map((item, idx) => (
               <div key={idx} className="flex flex-col gap-2 cursor-pointer group">
                 <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                   <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                 </div>
                 <p className="text-xs text-center text-gray-300 font-light truncate">{item.title}</p>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
}
