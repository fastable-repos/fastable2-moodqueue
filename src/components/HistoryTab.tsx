import { useState } from 'react';
import { Playlist } from '../types';
import { getMoodGradient } from '../utils/playlistGenerator';

interface Props {
  history: Playlist[];
  onClearHistory: () => void;
}

export default function HistoryTab({ history, onClearHistory }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const sorted = [...history].sort(
    (a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime(),
  );

  const handleClear = () => {
    onClearHistory();
    setShowClearConfirm(false);
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4" data-testid="history-tab">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Playlist History</h2>
          <p className="text-sm text-gray-400 mt-0.5">
            {history.length} {history.length === 1 ? 'playlist' : 'playlists'} generated
          </p>
        </div>

        {history.length > 0 && (
          <div>
            {showClearConfirm ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Are you sure?</span>
                <button
                  onClick={handleClear}
                  data-testid="confirm-clear-btn"
                  className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 text-sm transition-colors"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowClearConfirm(true)}
                data-testid="clear-history-btn"
                className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-900/20 text-sm font-medium transition-colors"
              >
                Clear History
              </button>
            )}
          </div>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🎵</div>
          <h3 className="text-xl font-bold text-gray-300 mb-2">No playlists yet</h3>
          <p className="text-gray-500">
            Generate your first playlist from the Dashboard
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sorted.map(playlist => {
            const gradient = getMoodGradient(playlist.moodProfile);
            const isExpanded = expanded === playlist.id;

            return (
              <div
                key={playlist.id}
                className="rounded-xl border border-white/10 overflow-hidden"
                data-testid="history-playlist-item"
              >
                {/* Header row */}
                <div
                  className={`bg-gradient-to-r ${gradient} p-4 cursor-pointer`}
                  onClick={() => setExpanded(isExpanded ? null : playlist.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          className="font-bold text-white text-lg"
                          data-testid="history-playlist-name"
                        >
                          {playlist.name}
                        </h3>
                        <span className="text-white/60 text-xs">
                          {playlist.tracks.length} tracks
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span
                          className="text-white/70 text-xs"
                          data-testid="history-timestamp"
                        >
                          {new Date(playlist.generatedAt).toLocaleString()}
                        </span>
                        <span className="text-white/60 text-xs flex items-center gap-1">
                          🌤 {playlist.weatherContext}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex gap-1.5 flex-wrap justify-end">
                        {playlist.moodTags.slice(0, 3).map(tag => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-0.5 rounded-full bg-white/20 text-white font-medium"
                            data-testid="history-mood-tag"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-white/60 text-lg ml-2">
                        {isExpanded ? '▲' : '▼'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expanded track list */}
                {isExpanded && (
                  <div
                    className="bg-[#0F0F1A]/90 divide-y divide-white/5"
                    data-testid="history-track-list"
                  >
                    {playlist.tracks.map((track, i) => (
                      <div key={track.id} className="flex items-center gap-3 px-5 py-3">
                        <span className="w-5 text-right text-gray-500 text-sm shrink-0">{i + 1}</span>
                        <div
                          className={`w-8 h-8 rounded-md bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}
                        >
                          <span className="text-xs">🎵</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-100 truncate">{track.title}</p>
                          <p className="text-xs text-gray-400 truncate">{track.artist}</p>
                        </div>
                        <span className="text-xs text-gray-500 shrink-0">{track.duration}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
