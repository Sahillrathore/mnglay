import React, { useState } from 'react';

const Header = ({ onMenuClick }) => (
  <header className="bg-white px-4 py-3 pb-4 flex items-center justify-between border-b-2 border-gray-300 shadow-sm sticky top-0 z-50 w-full">
    {/* Left Logo Side */}
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {/* Flame Logo Placeholder */}
        {/* <div className="mr-2">
          <svg width="24" height="36" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C12 2 5 11 5 18C5 22.866 8.13401 26 12 26C15.866 26 19 22.866 19 18C19 11 12 2 12 2Z" fill="url(#paint0_linear)"/>
            <path d="M6 30H18V34H6V30Z" fill="#0B519E"/>
            <defs>
              <linearGradient id="paint0_linear" x1="12" y1="2" x2="12" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F59E0B" />
                <stop offset="1" stopColor="#DC2626" />
              </linearGradient>
            </defs>
          </svg>
        </div> */}
        {/* <div className="flex flex-col">
          <span className="text-[#0B519E] font-medium text-lg leading-tight md:text-xl font-sans tracking-wide">Mangalayatan</span>
          <span className="text-[#f16f24] text-[10px] md:text-xs font-bold self-end uppercase tracking-[0.2em] relative -top-[2px]">Online</span>
        </div> */}

        <img src="/logo.png" className='sm:w-60 w-2/3' alt="" />
      </div>

      {/* Divider */}
      <div className="w-[1px] h-8 bg-gray-300 mx-2 hidden sm:block"></div>

      {/* NAAC Grade */}
      {/* <div className="hidden sm:flex flex-col items-center leading-none">
        <span className="text-[#f16f24] font-bold text-xs tracking-wider">NAAC</span>
        <span className="text-gray-600 font-bold text-[10px]">GRADE <span className="text-[#f16f24] text-base ml-0.5">A+</span></span>
      </div> */}
    </div>

    {/* Right Hamburger */}
    <button onClick={onMenuClick} className="p-1 focus:outline-none focus:bg-gray-100 rounded text-gray-800">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>
  </header>
);

const Footer = () => (
  <footer className="bg-[#0b519e] text-white py-4 md:py-6 relative z-10 w-full">
    <div className="text-center text-xs md:text-sm px-4 font-light tracking-wide">
      © 2023 Mangalayatan University Online. All Rights Reserved
    </div>
  </footer>
);

const SupportButton = () => (
  <div className="fixed bottom-[3.5rem] right-0 md:right-8 lg:right-16 z-40 rounded-l-md overflow-hidden shadow-2xl">
    <button className="bg-[#0b519e] hover:bg-[#093e7a] transition-colors text-white px-4 py-2.5 md:py-3 flex items-center gap-2">
      <svg className="w-5 h-5 text-white stroke-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M5.636 18.364a9 9 0 010-12.728m0 0l2.829 2.829m-2.829-2.829L3 3M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      <span className="font-normal text-sm md:text-base tracking-wide">Student Support</span>
    </button>
  </div>
);

const ActionButtons = ({ pdfUrl }) => (
  <div className="flex justify-center items-center gap-6 py-6 pb-8">
    {/* Print Button */}
    <button className="flex flex-col items-center hover:scale-105 transition-transform cursor-pointer">
      <img src="/printer.png" alt="Print" className="w-8 h-8 opacity-90" />
    </button>
    {/* PDF Button */}
    <a href={pdfUrl} download="Student Id Card.png" className="flex flex-col items-center hover:scale-105 transition-transform cursor-pointer">
      <img src="/pdflogo.png" alt="PDF" className="w-9 h-9" />
    </a>
  </div>
);

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-gray-800 overflow-x-hidden">
      <Header onMenuClick={() => setIsSidebarOpen(true)} />

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Right Sidebar */}
      <div className={`fixed inset-y-0 right-0 w-72 bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-[#0b519e] text-white">
          <h2 className="font-semibold text-lg tracking-wide">Menu</h2>
          <button onClick={() => setIsSidebarOpen(false)} className="p-1 hover:bg-black/20 rounded focus:outline-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <div className="p-6 flex flex-col items-center border-b border-gray-100 bg-gray-50/50">
          <div className="w-20 h-20 bg-white rounded-full mb-4 flex items-center justify-center overflow-hidden border-2 border-[#f16f24] shadow-sm">
            <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
               <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <h3 className="font-bold text-[#0b519e] text-lg uppercase tracking-wide">Student Login</h3>
          <p className="text-gray-700 font-medium mt-1 text-base">Name : Sahil</p>
        </div>
        
        <div className="p-4 flex flex-col gap-2 mt-2">
            <button className="text-left w-full py-2.5 px-4 hover:bg-blue-50 text-[#0b519e] font-medium rounded-md transition-colors flex items-center gap-3">
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
              Dashboard
            </button>
            <button className="text-left w-full py-2.5 px-4 hover:bg-blue-50 text-[#0b519e] font-medium rounded-md transition-colors flex items-center gap-3">
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              My Profile
            </button>
            <button className="text-left w-full py-2.5 px-4 hover:bg-red-50 text-red-600 font-medium rounded-md transition-colors flex items-center gap-3 mt-4 border border-red-100">
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
              Logout
            </button>
        </div>
      </div>

      {/* Container simulating white browser background behind the inner page block */}
      <main className="flex-1 w-full bg-white flex flex-col items-center pt-6 pb-12 relative overflow-x-hidden">

        {/* Soft blue central background block */}
        <div className="bg-[#D4EAFF] w-[94%] min-h-screen pb-16 flex flex-col pt-8">

          {/* Main Title Banner */}
          <div className="bg-[#0b519e] w-[90%] md:w-[80%] max-w-2xl mx-auto py-2.5 mb-8 shadow flex justify-center items-center">
            <h1 className="text-white text-lg font-thin tracking-[1.1] md:text-2xl font-normal tracking-wide">
              Student Identity Card
            </h1>
          </div>

          <div className="w-[90%] md:w-[80%] max-w-2xl mx-auto flex flex-col">

            {/* Front Card Container */}
            <div className="w-full bg-white shadow-gray-300/50 flex items-center justify-center outline outline-1 outline-gray-200">
              <img
                src="/idfront.png"
                alt="Front ID Card"
                className="w-full h-auto object-contain block aspect-[1.6/1]"
              />
            </div>

            <ActionButtons pdfUrl="/idfront.png" />

            {/* Back Card Container */}
            <div className="w-full bg-white shadow-xl shadow-gray-300/50 flex items-center justify-center outline outline-1 outline-gray-200">
              <img
                src="idback.png"
                alt="Back ID Card"
                className="w-full h-auto object-contain block aspect-[1.6/1]"
              />
            </div>

            <ActionButtons pdfUrl="idback.png" />

          </div>

        </div>

      </main>

      <SupportButton />
      <Footer />
    </div>
  );
}

export default App;
