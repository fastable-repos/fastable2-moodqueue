import { useState } from 'react';
import { UserMessage, CalendarEvent, WeatherState } from '../types';

const WEATHER_CONDITIONS = ['Sunny', 'Cloudy', 'Rainy', 'Stormy', 'Snowy', 'Foggy', 'Windy'] as const;
const EVENT_TYPES = ['meeting', 'interview', 'workout', 'social', 'medical', 'personal', 'deadline'] as const;

const weatherIcons: Record<string, string> = {
  Sunny: '☀️', Cloudy: '☁️', Rainy: '🌧️', Stormy: '⛈️', Snowy: '🌨️', Foggy: '🌫️', Windy: '💨',
};

const eventTypeColors: Record<string, string> = {
  meeting: 'bg-purple-900/40 text-purple-300 border-purple-700/40',
  interview: 'bg-red-900/40 text-red-300 border-red-700/40',
  workout: 'bg-green-900/40 text-green-300 border-green-700/40',
  social: 'bg-yellow-900/40 text-yellow-300 border-yellow-700/40',
  medical: 'bg-blue-900/40 text-blue-300 border-blue-700/40',
  personal: 'bg-gray-800/40 text-gray-300 border-gray-700/40',
  deadline: 'bg-orange-900/40 text-orange-300 border-orange-700/40',
};

interface Props {
  messages: UserMessage[];
  calendarEvents: CalendarEvent[];
  weather: WeatherState;
  onMessagesChange: (msgs: UserMessage[]) => void;
  onCalendarChange: (evts: CalendarEvent[]) => void;
  onWeatherChange: (w: WeatherState) => void;
}

export default function SignalsPanel({
  messages,
  calendarEvents,
  weather,
  onMessagesChange,
  onCalendarChange,
  onWeatherChange,
}: Props) {
  const [newMsgText, setNewMsgText] = useState('');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('12:00');
  const [newEventType, setNewEventType] = useState<CalendarEvent['type']>('meeting');

  const addMessage = () => {
    const text = newMsgText.trim();
    if (!text) return;
    const msg: UserMessage = {
      id: `msg-${Date.now()}`,
      text,
      timestamp: new Date().toISOString(),
    };
    onMessagesChange([...messages, msg]);
    setNewMsgText('');
  };

  const removeMessage = (id: string) => {
    onMessagesChange(messages.filter(m => m.id !== id));
  };

  const addEvent = () => {
    const title = newEventTitle.trim();
    if (!title) return;
    const [startH, startM] = newEventTime.split(':').map(Number);
    const endH = Math.min(startH + 1, 23);
    const event: CalendarEvent = {
      id: `evt-${Date.now()}`,
      title,
      startTime: newEventTime,
      endTime: `${String(endH).padStart(2, '0')}:${String(startM).padStart(2, '0')}`,
      type: newEventType,
    };
    onCalendarChange([...calendarEvents, event]);
    setNewEventTitle('');
  };

  const removeEvent = (id: string) => {
    onCalendarChange(calendarEvents.filter(e => e.id !== id));
  };

  return (
    <div className="space-y-4" data-testid="signals-panel">
      {/* Recent Messages */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-base">💬</span>
          <h2 className="text-sm font-semibold text-white">Recent Messages</h2>
          {messages.length === 0 && (
            <span className="ml-auto text-xs bg-yellow-900/30 border border-yellow-700/30 text-yellow-400 px-2 py-0.5 rounded-full">
              No messages
            </span>
          )}
        </div>

        <div className="space-y-2 mb-3 max-h-48 overflow-y-auto pr-1">
          {messages.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-4" data-testid="no-messages-notice">
              No message signals. Add some to improve mood detection.
            </p>
          ) : (
            messages.map(msg => (
              <div
                key={msg.id}
                className="group relative rounded-lg bg-white/5 border border-white/10 p-3 text-sm text-gray-300 leading-snug"
                data-testid="message-item"
              >
                <span>{msg.text}</span>
                <button
                  onClick={() => removeMessage(msg.id)}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400 text-xs"
                  aria-label="Remove message"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        <div className="flex gap-2">
          <textarea
            value={newMsgText}
            onChange={e => setNewMsgText(e.target.value)}
            placeholder="Paste or type a message snippet…"
            rows={2}
            data-testid="message-input"
            className="flex-1 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500/50 resize-none"
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addMessage(); } }}
          />
          <button
            onClick={addMessage}
            disabled={!newMsgText.trim()}
            data-testid="add-message-btn"
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-sm font-medium transition-colors self-end"
          >
            Add
          </button>
        </div>
      </div>

      {/* Calendar Events */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-base">📅</span>
          <h2 className="text-sm font-semibold text-white">Calendar Events</h2>
        </div>

        <div className="space-y-2 mb-3 max-h-48 overflow-y-auto pr-1">
          {calendarEvents.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-2">No events added.</p>
          ) : (
            calendarEvents
              .sort((a, b) => a.startTime.localeCompare(b.startTime))
              .map(evt => (
                <div
                  key={evt.id}
                  className="group flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 p-2.5"
                  data-testid="calendar-event-item"
                >
                  <span className="text-xs text-gray-400 shrink-0 w-12">{evt.startTime}</span>
                  <span className="text-sm text-gray-200 flex-1 truncate">{evt.title}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded border ${eventTypeColors[evt.type]}`}>
                    {evt.type}
                  </span>
                  <button
                    onClick={() => removeEvent(evt.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400 text-xs shrink-0"
                    aria-label="Remove event"
                  >
                    ✕
                  </button>
                </div>
              ))
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            value={newEventTitle}
            onChange={e => setNewEventTitle(e.target.value)}
            placeholder="Event title"
            data-testid="event-title-input"
            className="col-span-2 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
            onKeyDown={e => { if (e.key === 'Enter') addEvent(); }}
          />
          <input
            type="time"
            value={newEventTime}
            onChange={e => setNewEventTime(e.target.value)}
            data-testid="event-time-input"
            className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500/50"
          />
          <select
            value={newEventType}
            onChange={e => setNewEventType(e.target.value as CalendarEvent['type'])}
            data-testid="event-type-select"
            className="rounded-lg bg-[#0F0F1A] border border-white/10 px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500/50"
          >
            {EVENT_TYPES.map(t => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
          <button
            onClick={addEvent}
            disabled={!newEventTitle.trim()}
            data-testid="add-event-btn"
            className="col-span-2 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-sm font-medium transition-colors"
          >
            Add Event
          </button>
        </div>
      </div>

      {/* Weather */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-base">🌡️</span>
          <h2 className="text-sm font-semibold text-white">Current Weather</h2>
        </div>

        <div className="space-y-4">
          {/* Condition selector */}
          <div className="grid grid-cols-4 gap-2">
            {WEATHER_CONDITIONS.map(cond => (
              <button
                key={cond}
                onClick={() => onWeatherChange({ ...weather, condition: cond })}
                data-testid={`weather-${cond.toLowerCase()}`}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg border text-xs transition-all ${
                  weather.condition === cond
                    ? 'border-purple-500/60 bg-purple-900/30 text-purple-200'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20'
                }`}
              >
                <span className="text-lg">{weatherIcons[cond]}</span>
                <span>{cond}</span>
              </button>
            ))}
          </div>

          {/* Temperature */}
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={weather.temperature}
              onChange={e => onWeatherChange({ ...weather, temperature: Number(e.target.value) })}
              data-testid="temperature-input"
              className="w-24 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500/50"
            />
            <div className="flex gap-1">
              {(['F', 'C'] as const).map(u => (
                <button
                  key={u}
                  onClick={() => onWeatherChange({ ...weather, unit: u })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    weather.unit === u
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  °{u}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-2xl">{weatherIcons[weather.condition]}</span>
              <span className="text-sm text-gray-300">
                {weather.temperature}°{weather.unit}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
