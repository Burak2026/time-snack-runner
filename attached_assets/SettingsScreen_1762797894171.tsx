import React from 'react';
import { SettingsState } from './types';

interface SettingsScreenProps {
  settings: SettingsState;
  onSettingsChange: (settings: SettingsState) => void;
  onBack: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ settings, onSettingsChange, onBack }) => {

  const handleToggle = (setting: keyof SettingsState) => {
    onSettingsChange({
      ...settings,
      [setting]: !settings[setting],
    });
  };

  const ToggleButton: React.FC<{
    label: string;
    isOn: boolean;
    onToggle: () => void;
    disabled?: boolean;
    description?: string;
  }> = ({ label, isOn, onToggle, disabled, description }) => (
    <div>
      <div className="flex items-center justify-between w-full p-4 bg-black/30 rounded-lg">
        <span className={`text-xl font-bold ${disabled ? 'text-gray-500' : 'text-white'}`}>{label}</span>
        <button
          onClick={onToggle}
          disabled={disabled}
          className={`w-24 py-2 font-bold rounded transition-colors ${
            disabled
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
              : isOn
              ? 'bg-green-500 hover:bg-green-600'
              : 'bg-red-500 hover:bg-red-600'
          }`}
          aria-label={`Turn ${label} ${isOn ? 'off' : 'on'}`}
        >
          {disabled ? 'N/A' : (isOn ? 'ON' : 'OFF')}
        </button>
      </div>
      {description && <p className="text-xs text-gray-400 mt-1 text-left px-1">{description}</p>}
    </div>
  );


  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-indigo-900 flex flex-col items-center justify-start p-4 text-center">
      <h1 className="text-4xl font-bold text-yellow-300 drop-shadow-lg my-4" style={{ fontFamily: '"Press Start 2P", cursive' }}>
        SETTINGS
      </h1>

      <div className="w-full max-w-sm space-y-4 my-8">
        <ToggleButton
          label="Sound"
          isOn={false}
          onToggle={() => {}}
          disabled={true}
          description="Sound is disabled in this environment."
        />
        <ToggleButton
          label="Screen Shake"
          isOn={settings.screenShakeOn}
          onToggle={() => handleToggle('screenShakeOn')}
        />
      </div>

      <button
        onClick={onBack}
        className="mt-auto mb-4 px-8 py-3 bg-gray-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-gray-700 transition-transform duration-200"
      >
        BACK
      </button>
    </div>
  );
};

export default SettingsScreen;