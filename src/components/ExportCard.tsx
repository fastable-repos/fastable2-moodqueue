import { useState } from 'react';
import { Playlist } from '../types';
import { getMoodGradient } from '../utils/playlistGenerator';

interface Props {
  playlist: Playlist;
  onClose: () => void;
}

export default function ExportCard({ playlist, onClose }: Props) {
  const [copied, setCopied] = useState(false);

  const gradient = getMoodGradient(playlist.moodProfile);

  const handleCopy = async () => {
    try {
      const lines = [
        `🎵 ${playlist.name}`,
        `📅 Generated: ${new Date(playlist.generatedAt).toLocaleString()}`,
        `🌤 Weather: ${playlist.weatherContext}`,
        `🏷 Mood: ${playlist.moodTags.join(', ')}`,
        '',
        ...playlist.tracks.map((t, i) => `${i + 1}. ${t.artist} — ${t.title}`),
      ];
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      data-testid="export-card-modal"
    >
      <div className="relative w-full max-w-md rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0F0F1A]">
        {/* Gradient banner */}
        <div className={`bg-gradient-to-r ${gradient} p-6 pb-8`} data-testid="export-gradient-banner">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-white/60 uppercase tracking-widest mb-1">
                MoodQueue Playlist
              </p>
              <h2 className="text-2xl font-bold text-white">{playlist.name}</h2>
            </div>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors text-xl leading-none"
              aria-label="Close export card"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {playlist.moodTags.map(tag => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full bg-white/20 text-white font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5 mt-3 text-white/70 text-sm">
            <span>🌤</span>
            <span>{playlist.weatherContext}</span>
          </div>
        </div>

        {/* Track preview */}
        <div className="p-5 max-h-64 overflow-y-auto space-y-2" data-testid="export-track-list">
          {playlist.tracks.slice(0, 8).map((track, i) => (
            <div key={track.id} className="flex items-center gap-3 text-sm">
              <span className="text-gray-500 w-5 text-right shrink-0">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <span className="text-gray-200 truncate block">{track.title}</span>
                <span className="text-gray-500 truncate block text-xs">{track.artist}</span>
              </div>
              <span className="text-gray-500 text-xs shrink-0">{track.duration}</span>
            </div>
          ))}
          {playlist.tracks.length > 8 && (
            <p className="text-xs text-gray-500 text-center pt-1">
              +{playlist.tracks.length - 8} more tracks
            </p>
          )}
        </div>

        {/* Mood scores */}
        <div className="px-5 pb-4 grid grid-cols-5 gap-2">
          {Object.entries(playlist.moodProfile).map(([dim, val]) => (
            <div key={dim} className="flex flex-col items-center gap-1">
              <div className="w-full bg-white/10 rounded-full h-1.5">
                <div
                  className="bg-purple-400 h-1.5 rounded-full"
                  style={{ width: `${val}%` }}
                />
              </div>
              <span className="text-xs text-gray-500">{dim}</span>
            </div>
          ))}
        </div>

        {/* Copy button */}
        <div className="px-5 pb-5">
          <button
            onClick={handleCopy}
            data-testid="copy-to-clipboard-btn"
            className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
              copied
                ? 'bg-green-600 text-white'
                : 'bg-purple-600 hover:bg-purple-500 text-white'
            }`}
          >
            {copied ? (
              <>
                <span>✓</span>
                Copied to Clipboard!
              </>
            ) : (
              <>
                <span>📋</span>
                Copy to Clipboard
              </>
            )}
          </button>
        </div>
      </div>

      {/* Toast */}
      {copied && (
        <div
          data-testid="copy-success-toast"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-full font-medium shadow-xl flex items-center gap-2 animate-bounce"
        >
          <span>✓</span>
          Copied to clipboard!
        </div>
      )}
    </div>
  );
}
