import React, { useEffect, useState } from 'react';
import './SplashScreen.css';

const SplashScreen = ({ onFinish }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // 1. Start fading out after 1.6 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1600);

    // 2. Remove splash screen completely after fade animation finishes (2.1s total)
    const finishTimer = setTimeout(() => {
      onFinish();
    }, 2100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className={`splash-container ${fadeOut ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <img src="/faviconNew.svg" alt="Mohammed Danish Logo" className="splash-logo" />
        <div className="splash-bar">
          <div className="splash-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;