import { TimelineSlot } from '../types';

interface Props {
  slots: TimelineSlot[];
  hasPlaylist: boolean;
}

const slotIcons: Record<string, string> = {
  Morning: '🌅',
  Midday: '☀️',
  Afternoon: '🌤️',
  Evening: '🌆',
  Night: '🌙',
};

const slotTimes: Record<string, string> = {
  Morning: '6–11 AM',
  Midday: '11 AM–1 PM',
  Afternoon: '1–5 PM',
  Evening: '5–8 PM',
  Night: '8–11 PM',
};

export default function TimelinePanel({ slots, hasPlaylist }: Props) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5" data-testid="timeline-panel">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base">📊</span>
        <h2 className="text-sm font-semibold text-white">Mood Timeline</h2>
        <span className="text-xs text-gray-500 ml-auto">Today</span>
      </div>

      {!hasPlaylist ? (
        <div className="space-y-3">
          {['Morning', 'Midday', 'Afternoon', 'Evening', 'Night'].map(slot => (
            <div
              key={slot}
              className="flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 p-3 opacity-40"
              data-testid="timeline-slot-placeholder"
            >
              <span className="text-lg">{slotIcons[slot]}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-300">{slot}</span>
                  <span className="text-xs text-gray-500">{slotTimes[slot]}</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
          <p className="text-xs text-gray-500 text-center pt-2">
            Generate a playlist to see your mood arc
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {slots.map(({ slot, moodLabel, primaryColor }) => (
            <div
              key={slot}
              className="flex items-center gap-3 rounded-lg border p-3 transition-all"
              style={{ borderColor: `${primaryColor}30`, background: `${primaryColor}10` }}
              data-testid="timeline-slot"
            >
              <span className="text-xl">{slotIcons[slot]}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-gray-200">{slot}</span>
                  <span className="text-xs text-gray-400">{slotTimes[slot]}</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  {/* Progress bar */}
                  <div className="flex-1 h-1.5 rounded-full bg-white/10">
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: '75%', backgroundColor: primaryColor }}
                    />
                  </div>
                  {/* Mini playlist chip */}
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium shrink-0"
                    style={{
                      backgroundColor: `${primaryColor}25`,
                      color: primaryColor,
                      border: `1px solid ${primaryColor}40`,
                    }}
                    data-testid="timeline-mood-chip"
                  >
                    {moodLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
