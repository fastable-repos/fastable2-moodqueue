import { useState } from 'react';
import { Playlist } from '../types';
import { getMoodGradient } from '../utils/playlistGenerator';
import ExportCard from './ExportCard';

interface Props {
  playlist: Playlist;
  spotifyConnected: boolean;
}

export default function PlaylistCard({ playlist, spotifyConnected }: Props) {
  const [showExport, setShowExport] = useState(false);
  const gradient = getMoodGradient(playlist.moodProfile);

  return (
    <>
      <div className="rounded-xl border border-white/10 overflow-hidden" data-testid="playlist-card">
        {/* Gradient banner */}
        <div className={`bg-gradient-to-r ${gradient} px-6 py-5`} data-testid="playlist-banner">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-white/60 uppercase tracking-widest mb-1">
                Your Playlist
              </p>
              <h2 className="text-2xl font-bold text-white" data-testid="playlist-name">
                {playlist.name}
              </h2>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 bg-white/10 rounded-full px-3 py-1" data-testid="weather-badge">
              <span>🌤</span>
              <span className="text-white text-xs font-medium">{playlist.weatherContext}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {playlist.moodTags.map(tag => (
              <span
                key={tag}
                data-testid="mood-tag"
                className="text-xs px-2.5 py-0.5 rounded-full bg-white/20 text-white font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Track list */}
        <div className="bg-[#0F0F1A]/80 divide-y divide-white/5" data-testid="track-list">
          {playlist.tracks.map((track, index) => (
            <div
              key={track.id}
              className="flex items-center gap-3 px-5 py-3 group hover:bg-white/5 transition-colors"
              data-testid="track-row"
            >
              {/* Index / play icon */}
              <div className="w-6 text-center shrink-0">
                <span className="text-gray-500 text-sm group-hover:hidden">{index + 1}</span>
                <span className="text-white text-sm hidden group-hover:inline">▶</span>
              </div>

              {/* Album art placeholder */}
              <div className={`w-10 h-10 rounded-md bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-sm`}>
                <span className="text-xs">🎵</span>
              </div>

              {/* Title & artist */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-100 truncate">{track.title}</p>
                <p className="text-xs text-gray-400 truncate">{track.artist}</p>
              </div>

              {/* Duration */}
              <span className="text-xs text-gray-500 shrink-0 group-hover:hidden">
                {track.duration}
              </span>

              {/* Spotify link */}
              {spotifyConnected ? (
                <a
                  href={`https://open.spotify.com/search/${encodeURIComponent(track.spotifyQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="open-in-spotify-btn"
                  className="hidden group-hover:flex items-center gap-1 text-xs text-[#1DB954] font-medium hover:underline shrink-0"
                >
                  <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                  Open
                </a>
              ) : (
                <span className="hidden group-hover:block text-xs text-gray-500 shrink-0">
                  {track.duration}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-white/5 flex items-center justify-between border-t border-white/10">
          <span className="text-xs text-gray-500">
            {playlist.tracks.length} tracks · {new Date(playlist.generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <button
            onClick={() => setShowExport(true)}
            data-testid="export-card-btn"
            className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 font-medium transition-colors"
          >
            <span>📤</span>
            Export
          </button>
        </div>
      </div>

      {showExport && (
        <ExportCard playlist={playlist} onClose={() => setShowExport(false)} />
      )}
    </>
  );
}
