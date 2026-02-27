import { useState, useEffect, useCallback } from 'react';
import { AppData, MoodProfile, Playlist } from './types';
import { loadData, saveData } from './utils/storage';
import { analyzeMood, getMoodTags, generateTimelineSlots } from './utils/moodEngine';
import { generatePlaylist } from './utils/playlistGenerator';
import Header from './components/Header';
import SignalsPanel from './components/SignalsPanel';
import MoodGauges from './components/MoodGauges';
import MoodOverridePanel from './components/MoodOverridePanel';
import PlaylistCard from './components/PlaylistCard';
import TimelinePanel from './components/TimelinePanel';
import HistoryTab from './components/HistoryTab';

export default function App() {
  const [data, setData] = useState<AppData>(() => loadData());
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history'>('dashboard');
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist | null>(null);
  const [detectedProfile, setDetectedProfile] = useState<MoodProfile | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Persist data changes
  useEffect(() => {
    saveData(data);
  }, [data]);

  const updateData = useCallback((updates: Partial<AppData>) => {
    setData(prev => ({ ...prev, ...updates }));
  }, []);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      // Simulate 2-second analysis
      await new Promise(resolve => setTimeout(resolve, 2000));

      const profile = analyzeMood(
        data.userMessages,
        data.calendarEvents,
        data.weatherState,
        data.moodOverrides,
      );
      const tags = getMoodTags(profile, data.weatherState);
      const slots = generateTimelineSlots(data.calendarEvents, data.weatherState);
      const playlist = generatePlaylist(profile, data.weatherState, tags, slots);

      setDetectedProfile(profile);
      setCurrentPlaylist(playlist);

      updateData({
        playlistHistory: [playlist, ...data.playlistHistory],
      });
    } catch (err) {
      console.error('Failed to generate playlist:', err);
      setErrorMsg('Something went wrong during generation. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSpotifyConnect = () => {
    const token = `mock_token_${Date.now()}`;
    updateData({ spotifyConnected: true, mockToken: token });
  };

  const handleClearHistory = () => {
    updateData({ playlistHistory: [] });
  };

  const timelineSlots = currentPlaylist?.timelineSlots ?? [];

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        spotifyConnected={data.spotifyConnected}
        onSpotifyConnect={handleSpotifyConnect}
      />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'history' ? (
          <HistoryTab
            history={data.playlistHistory}
            onClearHistory={handleClearHistory}
          />
        ) : (
          /* Dashboard: three-column grid */
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr_280px] gap-6">
            {/* Left — Signals Panel */}
            <aside>
              <SignalsPanel
                messages={data.userMessages}
                calendarEvents={data.calendarEvents}
                weather={data.weatherState}
                onMessagesChange={msgs => updateData({ userMessages: msgs })}
                onCalendarChange={evts => updateData({ calendarEvents: evts })}
                onWeatherChange={w => updateData({ weatherState: w })}
              />
            </aside>

            {/* Center — Generation + Playlist */}
            <section className="space-y-5">
              {/* Mood Gauges */}
              <MoodGauges profile={detectedProfile} />

              {/* Generate Button */}
              {!currentPlaylist && (
                <div className="flex flex-col items-center justify-center py-12 rounded-xl border border-white/10 bg-white/5">
                  <div className="relative mb-6">
                    {/* Pulse ring */}
                    {!isGenerating && (
                      <div className="absolute inset-0 rounded-full bg-purple-600/30 animate-ping" />
                    )}
                    <button
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      data-testid="generate-btn"
                      className="relative w-40 h-40 rounded-full bg-gradient-to-br from-purple-600 to-violet-800 hover:from-purple-500 hover:to-violet-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-2xl shadow-purple-500/30 flex flex-col items-center justify-center gap-2"
                    >
                      {isGenerating ? (
                        <>
                          <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                          <span className="text-xs font-medium text-white/80">Analyzing…</span>
                        </>
                      ) : (
                        <>
                          <span className="text-4xl">🎵</span>
                          <span className="text-xs font-bold text-white text-center px-2 leading-snug">
                            Generate My Playlist
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  {isGenerating && (
                    <div className="space-y-2 text-center" data-testid="analysis-animation">
                      <p className="text-sm text-gray-400 animate-pulse">Analyzing mood signals…</p>
                      <div className="flex justify-center gap-1">
                        {['Messages', 'Calendar', 'Weather'].map((s, i) => (
                          <span
                            key={s}
                            className="text-xs px-2 py-0.5 rounded-full bg-purple-900/30 text-purple-300 border border-purple-700/30"
                            style={{ animationDelay: `${i * 0.2}s` }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {!isGenerating && (
                    <p className="text-sm text-gray-500 text-center max-w-xs">
                      We'll analyze your messages, calendar, and weather to create the perfect playlist for your mood.
                    </p>
                  )}

                  {errorMsg && (
                    <p className="mt-4 text-sm text-red-400 text-center" data-testid="error-msg">
                      {errorMsg}
                    </p>
                  )}
                </div>
              )}

              {/* Playlist result */}
              {currentPlaylist && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      Generated {new Date(currentPlaylist.generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <button
                      onClick={() => {
                        setCurrentPlaylist(null);
                        setDetectedProfile(null);
                      }}
                      className="text-sm text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-1"
                    >
                      ↩ Regenerate
                    </button>
                  </div>

                  <PlaylistCard
                    playlist={currentPlaylist}
                    spotifyConnected={data.spotifyConnected}
                  />

                  {/* Generate again button */}
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    data-testid="generate-btn"
                    className="w-full py-3 rounded-xl border border-purple-500/40 text-purple-400 hover:bg-purple-900/20 font-medium text-sm transition-colors disabled:opacity-40 flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <span className="w-4 h-4 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin" />
                        Analyzing…
                      </>
                    ) : (
                      '🔄 Generate New Playlist'
                    )}
                  </button>
                </div>
              )}

              {/* Mood Override Panel */}
              <MoodOverridePanel
                overrides={data.moodOverrides}
                detectedProfile={detectedProfile}
                onChange={overrides => updateData({ moodOverrides: overrides })}
              />
            </section>

            {/* Right — Timeline */}
            <aside>
              <TimelinePanel
                slots={timelineSlots}
                hasPlaylist={!!currentPlaylist}
              />
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
