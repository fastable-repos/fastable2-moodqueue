import { useState } from 'react';
import SpotifyModal from './SpotifyModal';

interface Props {
  activeTab: 'dashboard' | 'history';
  onTabChange: (tab: 'dashboard' | 'history') => void;
  spotifyConnected: boolean;
  onSpotifyConnect: () => void;
}

export default function Header({ activeTab, onTabChange, spotifyConnected, onSpotifyConnect }: Props) {
  const [showSpotifyModal, setShowSpotifyModal] = useState(false);

  const handleAuthorize = () => {
    setShowSpotifyModal(false);
    onSpotifyConnect();
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F0F1A]/90 backdrop-blur-md">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-teal-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <span className="text-sm">🎵</span>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Mood<span className="text-purple-400">Queue</span>
            </span>
          </div>

          {/* Nav Tabs */}
          <nav className="flex items-center gap-1 bg-white/5 rounded-lg p-1 border border-white/10">
            <button
              onClick={() => onTabChange('dashboard')}
              data-testid="tab-dashboard"
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onTabChange('history')}
              data-testid="tab-history"
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'history'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              History
            </button>
          </nav>

          {/* Spotify Button */}
          <div className="flex items-center gap-3">
            {spotifyConnected ? (
              <div
                data-testid="spotify-connected-badge"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-900/40 border border-green-500/40 text-green-400 text-sm font-medium"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Connected
              </div>
            ) : (
              <button
                onClick={() => setShowSpotifyModal(true)}
                data-testid="connect-spotify-btn"
                className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1DB954]/20 hover:bg-[#1DB954]/30 border border-[#1DB954]/40 text-[#1DB954] text-sm font-medium transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
                Connect Spotify
              </button>
            )}
          </div>
        </div>
      </header>

      {showSpotifyModal && (
        <SpotifyModal
          onClose={() => setShowSpotifyModal(false)}
          onAuthorize={handleAuthorize}
        />
      )}
    </>
  );
}
