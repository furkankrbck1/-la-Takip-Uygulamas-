import React, { createContext, useState, useContext } from 'react';

const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState(1); // 1 = normal, 1.2 = büyük, 1.5 = çok büyük
  const [highContrast, setHighContrast] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const increaseFontSize = () => {
    setFontSize(prev => Math.min(prev + 0.2, 1.5));
  };

  const decreaseFontSize = () => {
    setFontSize(prev => Math.max(prev - 0.2, 0.8));
  };

  const toggleHighContrast = () => {
    setHighContrast(prev => !prev);
  };

  const toggleVoice = () => {
    setVoiceEnabled(prev => !prev);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        highContrast,
        voiceEnabled,
        increaseFontSize,
        decreaseFontSize,
        toggleHighContrast,
        toggleVoice,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};
