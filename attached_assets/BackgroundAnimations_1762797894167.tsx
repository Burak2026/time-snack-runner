import React from 'react';

interface BackgroundAnimationsProps {
  eraName: string;
}

const BackgroundAnimations: React.FC<BackgroundAnimationsProps> = ({ eraName }) => {
  switch (eraName) {
    case 'Stone Age':
      return <div className="clouds" />;
    case '1980s':
      return (
        <>
          <div className="neon-line" style={{ top: '20%', left: '10%', width: '15%', transform: 'rotate(20deg)' }} />
          <div className="neon-line" style={{ top: '60%', left: '80%', width: '10%', transform: 'rotate(-30deg)' }} />
          <div className="neon-line" style={{ top: '40%', left: '5%', width: '5%', transform: 'rotate(10deg)' }} />
        </>
      );
    case 'Future':
      return <div className="scan-line" />;
    default:
      return null;
  }
};

export default BackgroundAnimations;
