import { MoodProfile } from '../types';

interface GaugeProps {
  label: string;
  value: number;
  color: string;
  idle?: boolean;
}

function RadialGauge({ label, value, color, idle = false }: GaugeProps) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const displayValue = idle ? 0 : value;
  const strokeDashoffset = circumference - (displayValue / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90">
          {/* Background ring */}
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="7"
          />
          {/* Progress ring */}
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke={idle ? 'rgba(255,255,255,0.15)' : color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: 'stroke-dashoffset 1s ease-in-out, stroke 0.5s ease',
              filter: idle ? 'none' : `drop-shadow(0 0 4px ${color}80)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-sm font-bold"
            style={{ color: idle ? 'rgba(255,255,255,0.3)' : color }}
          >
            {idle ? '—' : value}
          </span>
        </div>
      </div>
      <span className="text-xs font-medium text-gray-400">{label}</span>
    </div>
  );
}

interface Props {
  profile: MoodProfile | null;
}

export default function MoodGauges({ profile }: Props) {
  const idle = !profile;
  const p = profile ?? { energy: 0, happiness: 0, stress: 0, focus: 0, calm: 0 };

  const gauges = [
    { label: 'Energy', value: p.energy, color: '#F59E0B' },
    { label: 'Happiness', value: p.happiness, color: '#00D4AA' },
    { label: 'Stress', value: p.stress, color: '#FF6B6B' },
    { label: 'Focus', value: p.focus, color: '#7C3AED' },
    { label: 'Calm', value: p.calm, color: '#60A5FA' },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5" data-testid="mood-gauges">
      <h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wider">
        Mood Dimensions
      </h3>
      <div className="flex items-center justify-around gap-2 flex-wrap">
        {gauges.map(g => (
          <RadialGauge key={g.label} {...g} idle={idle} />
        ))}
      </div>
    </div>
  );
}
