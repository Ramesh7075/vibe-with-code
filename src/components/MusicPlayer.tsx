import React, { useState, useRef, useEffect } from 'react';
import { DUMMY_TRACKS } from '../constants';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);

  return (
    <div className="w-full max-w-md brutal-border-magenta p-6 flex flex-col gap-6 bg-black">
      <div className="flex items-center gap-4 border-b-4 border-cyan pb-4">
        <div className="relative w-24 h-24 border-4 border-cyan overflow-hidden">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className={`w-full h-full object-cover grayscale contrast-200 ${isPlaying ? 'screen-tear' : ''}`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-magenta mix-blend-multiply opacity-50" />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="text-cyan font-display text-xs animate-pulse">PLAYING</span>
            </div>
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-sm font-display text-magenta truncate mb-2">
            {currentTrack.title.toUpperCase()}
          </h3>
          <p className="text-cyan text-xl font-sans truncate">
            {currentTrack.artist.toUpperCase()}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <audio
          ref={audioRef}
          src={currentTrack.url}
          onEnded={skipForward}
          autoPlay={isPlaying}
        />
        
        <div className="flex items-center justify-between font-display text-sm">
          <button
            onClick={skipBackward}
            className="text-cyan hover:text-black hover:bg-cyan border-2 border-cyan px-2 py-1 transition-none"
          >
            [PREV]
          </button>
          
          <button
            onClick={togglePlay}
            className="text-magenta hover:text-black hover:bg-magenta border-4 border-magenta px-4 py-2 transition-none"
          >
            {isPlaying ? '[PAUSE]' : '[PLAY]'}
          </button>
          
          <button
            onClick={skipForward}
            className="text-cyan hover:text-black hover:bg-cyan border-2 border-cyan px-2 py-1 transition-none"
          >
            [NEXT]
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-magenta font-display text-xs">VOL</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVolume(v);
              if (audioRef.current) audioRef.current.volume = v;
            }}
            className="flex-1 h-4 bg-black border-2 border-cyan appearance-none cursor-pointer accent-magenta"
          />
        </div>
      </div>

      <div className="text-center border-t-4 border-dashed border-magenta pt-4">
        <span className="text-cyan font-display text-[10px] tracking-widest">
          AUDIO.STREAM_ENCRYPTED
        </span>
      </div>
    </div>
  );
};

export default MusicPlayer;
