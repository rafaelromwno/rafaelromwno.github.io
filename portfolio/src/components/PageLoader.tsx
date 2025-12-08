import React, { useState, useEffect } from 'react';

const PageLoader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onComplete, 500);
    }, 800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-500 ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 border-2 border-muted rounded-full" />
          <div className="absolute inset-0 w-12 h-12 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-sm text-muted-foreground font-serif animate-pulse">Loading...</p>
      </div>
    </div>
  );
};

export default PageLoader;
