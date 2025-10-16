import React from 'react';

const Header = () => {
  return (
    <header className="mb-8">
      <div className="bg-gradient-to-r from-zoo-green-500 to-zoo-green-600 rounded-2xl p-8 text-center relative overflow-hidden shadow-lg">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="zoo-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M10,5 Q15,3 20,5 M5,10 Q3,15 5,20 M15,10 Q17,15 15,20" 
                    stroke="white" strokeWidth="0.5" fill="none" opacity="0.3"/>
            </pattern>
            <rect width="100" height="100" fill="url(#zoo-pattern)" />
          </svg>
        </div>
        
        <h1 className="text-5xl font-bold text-white relative z-10 drop-shadow-lg">
          Animals Classifier App
        </h1>
        <p className="text-white/90 mt-2 text-lg relative z-10">
          Upload an image and let AI identify the animal!
        </p>
      </div>
    </header>
  );
};

export default Header;
