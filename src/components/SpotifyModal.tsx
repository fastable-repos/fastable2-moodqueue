import { useState } from 'react';

interface Props {
  onClose: () => void;
  onAuthorize: () => void;
}

export default function SpotifyModal({ onClose, onAuthorize }: Props) {
  const [loading, setLoading] = useState(false);

  const handleAuthorize = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      onAuthorize();
    } catch (err) {
      console.error('Spotify authorization failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      data-testid="spotify-modal"
    >
      <div className="relative w-full max-w-md mx-4 rounded-2xl border border-white/10 bg-[#0F0F1A] p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-xl leading-none"
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#1DB954] flex items-center justify-center shadow-lg shadow-green-500/30">
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-black">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Connect Spotify</h2>
            <p className="text-gray-400 text-sm">
              Allow MoodQueue to create and manage playlists on your Spotify account
            </p>
          </div>

          <div className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-left space-y-2">
            <p className="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-3">
              MoodQueue will be able to:
            </p>
            {[
              'View your Spotify account info',
              'Create & modify playlists',
              'Access your listening history',
              'Control playback (Premium only)',
            ].map(perm => (
              <div key={perm} className="flex items-center gap-2 text-sm text-gray-300">
                <span className="text-[#1DB954] text-base">✓</span>
                {perm}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 w-full mt-2">
            <button
              onClick={handleAuthorize}
              disabled={loading}
              data-testid="authorize-spotify-btn"
              className="w-full py-3 rounded-xl font-bold text-black bg-[#1DB954] hover:bg-[#1ed760] disabled:opacity-60 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Authorizing…
                </>
              ) : (
                'Authorize'
              )}
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl font-medium text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-all"
            >
              Cancel
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-1">
            Demo mode — no real Spotify account needed
          </p>
        </div>
      </div>
    </div>
  );
}
