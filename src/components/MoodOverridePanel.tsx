import { MoodOverrides, MoodProfile } from '../types';
import { getMoodLabel } from '../utils/moodEngine';

interface Props {
  overrides: MoodOverrides;
  detectedProfile: MoodProfile | null;
  onChange: (overrides: MoodOverrides) => void;
}

function Slider({
  label,
  value,
  detectedValue,
  color,
  onChange,
}: {
  label: string;
  value: number;
  detectedValue: number;
  color: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-300">{label}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Auto: {detectedValue}</span>
          <span className="text-sm font-bold" style={{ color }}>
            {value}
          </span>
        </div>
      </div>
      <div className="relative h-2">
        {/* Track */}
        <div className="absolute inset-0 rounded-full bg-white/10" />
        {/* Ghost marker for detected value */}
        <div
          className="absolute top-0 bottom-0 rounded-full bg-white/20"
          style={{ width: `${detectedValue}%` }}
        />
        {/* Filled handle */}
        <div
          className="absolute top-0 bottom-0 rounded-full"
          style={{ width: `${value}%`, backgroundColor: color, opacity: 0.8 }}
        />
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          data-testid={`slider-${label.toLowerCase()}`}
        />
        {/* Thumb visual */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-md"
          style={{ left: `calc(${value}% - 8px)`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function getLiveLabel(energy: number, happiness: number, stress: number): string {
  const synthetic: MoodProfile = { energy, happiness, stress, focus: 50, calm: 50 };
  return getMoodLabel(synthetic);
}

export default function MoodOverridePanel({ overrides, detectedProfile, onChange }: Props) {
  const detected = detectedProfile ?? { energy: 50, happiness: 50, stress: 50, focus: 50, calm: 50 };

  const liveLabel = getLiveLabel(
    overrides.useOverride ? overrides.energy : detected.energy,
    overrides.useOverride ? overrides.happiness : detected.happiness,
    overrides.useOverride ? overrides.stress : detected.stress,
  );

  return (
    <div
      className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-5"
      data-testid="mood-override-panel"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Mood Override</h3>
          <p className="text-xs text-gray-500 mt-0.5">Fine-tune your mood manually</p>
        </div>

        {/* Toggle */}
        <label className="flex items-center gap-2 cursor-pointer">
          <span className="text-xs text-gray-400">Use my adjustments</span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={overrides.useOverride}
              onChange={e => onChange({ ...overrides, useOverride: e.target.checked })}
              data-testid="override-toggle"
            />
            <div
              className={`w-10 h-6 rounded-full transition-colors ${overrides.useOverride ? 'bg-purple-600' : 'bg-white/10'}`}
            />
            <div
              className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${overrides.useOverride ? 'translate-x-4' : ''}`}
            />
          </div>
        </label>
      </div>

      {/* Live mood label */}
      <div className="flex items-center justify-center py-2 rounded-lg bg-white/5 border border-white/10">
        <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
          {liveLabel}
        </span>
      </div>

      <div className={`space-y-5 transition-opacity ${overrides.useOverride ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
        <Slider
          label="Energy"
          value={overrides.energy}
          detectedValue={detected.energy}
          color="#F59E0B"
          onChange={v => onChange({ ...overrides, energy: v })}
        />
        <Slider
          label="Happiness"
          value={overrides.happiness}
          detectedValue={detected.happiness}
          color="#00D4AA"
          onChange={v => onChange({ ...overrides, happiness: v })}
        />
        <Slider
          label="Stress"
          value={overrides.stress}
          detectedValue={detected.stress}
          color="#FF6B6B"
          onChange={v => onChange({ ...overrides, stress: v })}
        />
      </div>
    </div>
  );
}
