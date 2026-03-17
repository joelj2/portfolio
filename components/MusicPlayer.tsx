"use client";
import { useState, useRef, useEffect, useCallback } from "react";

const playlist = [
  { id: 1, title: "Song One",   artist: "Artist Name", color: "#c9f31d", src: "/music/song1.mp3" },
  { id: 2, title: "Song Two",   artist: "Artist Name", color: "#7c3aed", src: "/music/song2.mp3" },
  { id: 3, title: "Song Three", artist: "Artist Name", color: "#ff6b6b", src: "/music/song3.mp3" },
  { id: 4, title: "Song Four",  artist: "Artist Name", color: "#06b6d4", src: "/music/song4.mp3" },
];

function formatTime(s: number) {
  if (!s || isNaN(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying]       = useState(false);
  const [currentTime, setCurrentTime]   = useState(0);
  const [duration, setDuration]         = useState(0);
  const [volume, setVolume]             = useState(0.6);
  const [isMuted, setIsMuted]           = useState(false);
  const [isShuffled, setIsShuffled]     = useState(false);
  const [isRepeating, setIsRepeating]   = useState(false);
  const [expanded, setExpanded]         = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = playlist[currentIndex];

  // Create audio element once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    audio.addEventListener("timeupdate",  () => setCurrentTime(audio.currentTime));
    audio.addEventListener("durationchange", () => setDuration(audio.duration));
    audio.addEventListener("ended", () => {
      if (isRepeating) {
        audio.currentTime = 0;
        audio.play();
      } else {
        const next = isShuffled
          ? Math.floor(Math.random() * playlist.length)
          : (currentIndex + 1) % playlist.length;
        setCurrentIndex(next);
      }
    });

    return () => { audio.pause(); audio.src = ""; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When track changes, load new src
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = track.src;
    audio.volume = isMuted ? 0 : volume;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  // Sync volume / mute
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Re-attach ended handler when repeat/shuffle/index changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => {
      if (isRepeating) {
        audio.currentTime = 0;
        audio.play();
      } else {
        const next = isShuffled
          ? Math.floor(Math.random() * playlist.length)
          : (currentIndex + 1) % playlist.length;
        setCurrentIndex(next);
      }
    };
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [isRepeating, isShuffled, currentIndex]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.src || audio.src === window.location.href) {
      audio.src = track.src;
      audio.load();
    }
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [isPlaying, track.src]);

  const handleNext = () => {
    const next = isShuffled
      ? Math.floor(Math.random() * playlist.length)
      : (currentIndex + 1) % playlist.length;
    setCurrentIndex(next);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play().catch(() => {}), 100);
  };

  const handlePrev = () => {
    if (currentTime > 3) {
      if (audioRef.current) audioRef.current.currentTime = 0;
    } else {
      const prev = (currentIndex - 1 + playlist.length) % playlist.length;
      setCurrentIndex(prev);
      setIsPlaying(true);
      setTimeout(() => audioRef.current?.play().catch(() => {}), 100);
    }
  };

  const handleTrackSelect = (index: number) => {
    setCurrentIndex(index);
    setIsPlaying(true);
    setTimeout(() => audioRef.current?.play().catch(() => {}), 100);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = val;
    setCurrentTime(val);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* ── Expanded panel ── */}
      {expanded && (
        <div className="mb-3 w-80 bg-[#12121a]/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-white/[0.06]">
            <span className="font-['DM_Mono'] text-[10px] text-[#c9f31d] uppercase tracking-widest">Now Playing</span>
            <button onClick={() => setExpanded(false)}
              className="text-[#6b6b80] hover:text-[#f0ede8] transition-colors text-xl leading-none cursor-pointer bg-transparent border-none">
              ×
            </button>
          </div>

          {/* Visualizer / art */}
          <div className="relative mx-5 mt-5 mb-4 rounded-xl overflow-hidden h-36 flex items-center justify-center"
            style={{ background: `radial-gradient(circle at 40% 40%, ${track.color}22, #0a0a0f)`, border: `1px solid ${track.color}22` }}>
            {isPlaying && (
              <>
                <div className="absolute w-16 h-16 rounded-full border opacity-30 animate-ping"
                  style={{ borderColor: track.color, animationDuration: "1.5s" }} />
                <div className="absolute w-24 h-24 rounded-full border opacity-20 animate-ping"
                  style={{ borderColor: track.color, animationDuration: "2s", animationDelay: "0.3s" }} />
              </>
            )}
            <div className="relative z-10">
              {isPlaying ? (
                <span className="inline-flex gap-1 items-end h-8">
                  {[1, 2, 3, 4].map((b) => (
                    <span key={b} className="w-1.5 rounded-full inline-block"
                      style={{
                        background: track.color,
                        height: "100%",
                        animation: `eqBar ${0.4 + b * 0.1}s ease-in-out infinite alternate`,
                      }} />
                  ))}
                </span>
              ) : (
                <span className="text-4xl" style={{ color: track.color }}>♪</span>
              )}
            </div>
          </div>

          {/* Track info */}
          <div className="px-5 mb-4 text-center">
            <p className="font-['Playfair_Display'] font-bold text-[#f0ede8] text-lg leading-tight mb-0.5">{track.title}</p>
            <p className="font-['DM_Mono'] text-xs text-[#6b6b80]">{track.artist}</p>
          </div>

          {/* Seek bar */}
          <div className="px-5 mb-3">
            <input type="range" min={0} max={duration || 0} step={0.5}
              value={currentTime} onChange={handleSeek}
              className="w-full h-1 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, ${track.color} ${progress}%, rgba(255,255,255,0.1) ${progress}%)`,
                accentColor: track.color,
              }} />
            <div className="flex justify-between mt-1">
              <span className="font-['DM_Mono'] text-[10px] text-[#6b6b80]">{formatTime(currentTime)}</span>
              <span className="font-['DM_Mono'] text-[10px] text-[#6b6b80]">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="px-5 mb-3 flex items-center justify-between">
            <button onClick={() => setIsShuffled(!isShuffled)}
              className={`text-lg p-2 rounded-lg transition-all cursor-pointer bg-transparent border-none ${isShuffled ? "text-[#c9f31d]" : "text-[#6b6b80] hover:text-[#f0ede8]"}`}>
              ⇄
            </button>
            <button onClick={handlePrev}
              className="text-[#9999aa] hover:text-[#f0ede8] transition-colors text-xl p-2 cursor-pointer bg-transparent border-none">
              ⏮
            </button>
            <button onClick={togglePlay}
              className="w-12 h-12 rounded-full flex items-center justify-center text-[#0a0a0f] font-bold text-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer border-none"
              style={{ background: track.color }}>
              {isPlaying ? "⏸" : "▶"}
            </button>
            <button onClick={handleNext}
              className="text-[#9999aa] hover:text-[#f0ede8] transition-colors text-xl p-2 cursor-pointer bg-transparent border-none">
              ⏭
            </button>
            <button onClick={() => setIsRepeating(!isRepeating)}
              className={`text-lg p-2 rounded-lg transition-all cursor-pointer bg-transparent border-none ${isRepeating ? "text-[#c9f31d]" : "text-[#6b6b80] hover:text-[#f0ede8]"}`}>
              ↻
            </button>
          </div>

          {/* Volume */}
          <div className="px-5 mb-4 flex items-center gap-3">
            <button onClick={() => setIsMuted(!isMuted)}
              className="text-sm cursor-pointer bg-transparent border-none w-5">
              {isMuted || volume === 0 ? "🔇" : volume < 0.4 ? "🔉" : "🔊"}
            </button>
            <input type="range" min={0} max={1} step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => { setVolume(parseFloat(e.target.value)); setIsMuted(false); }}
              className="flex-1 h-0.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #6b6b80 ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,0.08) ${(isMuted ? 0 : volume) * 100}%)`,
              }} />
          </div>

          {/* Playlist */}
          <div className="border-t border-white/[0.06] px-3 py-3">
            <p className="font-['DM_Mono'] text-[10px] text-[#6b6b80] uppercase tracking-widest px-2 mb-2">Playlist</p>
            {playlist.map((t, i) => (
              <button key={t.id} onClick={() => handleTrackSelect(i)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer bg-transparent border-none ${
                  i === currentIndex ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                }`}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] flex-shrink-0"
                  style={{ background: `${t.color}22`, border: `1px solid ${t.color}44`, color: t.color }}>
                  {i === currentIndex && isPlaying ? "♫" : i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium truncate ${i === currentIndex ? "" : "text-[#9999aa]"}`}
                    style={i === currentIndex ? { color: t.color } : {}}>
                    {t.title}
                  </p>
                  <p className="font-['DM_Mono'] text-[9px] text-[#6b6b80] truncate">{t.artist}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Collapsed pill ── */}
      {!expanded && (
        <div role="button" tabIndex={0}
          onClick={() => setExpanded(true)}
          onKeyDown={(e) => e.key === "Enter" && setExpanded(true)}
          className="flex items-center gap-3 bg-[#12121a] border border-[#c9f31d]/30 rounded-full px-4 py-3 shadow-[0_0_30px_rgba(0,0,0,0.8)] hover:border-[#c9f31d]/60 transition-all duration-200 cursor-pointer select-none">
          {/* Mini eq bars */}
          <div className="flex items-end gap-0.5 h-4 w-6">
            {[1, 2, 3].map((b) => (
              <span key={b} className="flex-1 rounded-full transition-all"
                style={{
                  background: isPlaying ? track.color : "#6b6b80",
                  height: `${[40, 70, 50][b - 1]}%`,
                  animation: isPlaying ? `eqBar ${0.4 + b * 0.15}s ease-in-out infinite alternate` : "none",
                }} />
            ))}
          </div>
          <div className="max-w-[100px]">
            <p className="text-xs font-medium truncate leading-tight" style={{ color: track.color }}>{track.title}</p>
            <p className="font-['DM_Mono'] text-[9px] text-[#6b6b80] truncate">{track.artist}</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); togglePlay(); }}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#0a0a0f] text-xs cursor-pointer hover:scale-110 transition-transform border-none"
            style={{ background: track.color }}>
            {isPlaying ? "⏸" : "▶"}
          </button>
        </div>
      )}

      <style>{`
        @keyframes eqBar { from { transform: scaleY(0.3); } to { transform: scaleY(1); } }
      `}</style>
    </div>
  );
}
