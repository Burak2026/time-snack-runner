import React, { useState } from 'react';

interface TutorialScreenProps {
  onComplete: () => void;
}

const tutorialSteps = [
  {
    emoji: '🎯',
    title: 'The Goal',
    text: 'Collect as many snacks as you can!',
  },
  {
    emoji: '💥',
    title: 'The Danger',
    text: '...while dodging the obstacles from each era!',
  },
  {
    emoji: '💻',
    title: 'Desktop Controls',
    text: 'Use the ← and → arrow keys to move left and right.',
  },
  {
    emoji: '📱',
    title: 'Mobile Controls',
    text: 'Tap and HOLD the left or right side of the screen to move.',
  },
  {
    emoji: '⏳',
    title: 'Time Jumps',
    text: 'The era changes every 30 seconds, bringing new snacks and dangers.',
  },
  {
    emoji: '🚀',
    title: "You're Ready!",
    text: 'Aim for a high score and unlock awesome new outfits. Good luck!',
  },
];

const TutorialScreen: React.FC<TutorialScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < tutorialSteps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const currentStep = tutorialSteps[step];
  const isLastStep = step === tutorialSteps.length - 1;

  return (
    <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 border-2 border-yellow-400 rounded-lg p-6 w-full max-w-sm text-center flex flex-col items-center gap-4">
        <div className="text-6xl">{currentStep.emoji}</div>
        <h2 className="text-2xl font-bold text-yellow-300" style={{ fontFamily: '"Press Start 2P", cursive' }}>
          {currentStep.title}
        </h2>
        <p className="text-lg text-white">{currentStep.text}</p>
        
        <div className="flex items-center justify-center mt-4">
            {tutorialSteps.map((_, index) => (
                <div 
                    key={index} 
                    className={`w-3 h-3 rounded-full mx-1 ${index === step ? 'bg-yellow-400' : 'bg-gray-600'}`}
                />
            ))}
        </div>

        <button
          onClick={handleNext}
          className={`mt-4 w-full px-6 py-3 font-bold text-xl rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-200 ${
            isLastStep 
              ? 'bg-green-500 text-white hover:bg-green-600' 
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          {isLastStep ? 'GOT IT!' : 'NEXT'}
        </button>
      </div>
    </div>
  );
};

export default TutorialScreen;