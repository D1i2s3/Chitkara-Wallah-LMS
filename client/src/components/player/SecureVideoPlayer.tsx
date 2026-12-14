// SecureVideoPlayer: Adaptive HTML5 Video Engine & Controls
// Authored by Mehak (Roll: 2410991264)
import React, { useState, useEffect, useRef } from 'react';
import { api, resolveApiUrl } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.js';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  ShieldCheck,
  Clock,
  BookmarkPlus,
  Trash2
} from 'lucide-react';

interface SecureVideoPlayerProps {
  lessonId: string;
  courseId: string;
  title: string;
  initialPositionSec?: number;
  onProgressUpdated?: (percent: number, isCompleted: boolean) => void;
}

interface TimestampNote {
  id: string;
  timestampSec: number;
  text: string;
  createdAt: string;
}

export const SecureVideoPlayer: React.FC<SecureVideoPlayerProps> = ({
  lessonId,
  courseId,
  title,
  initialPositionSec = 0,
  onProgressUpdated
}) => {
  const { user } = useAuth();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [tokenExpiresAt, setTokenExpiresAt] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [quality, setQuality] = useState<string>('Auto (1080p)');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Dynamic floating watermark coordinates
  const [watermarkPos, setWatermarkPos] = useState({ top: '25%', left: '30%' });

  // Notes at timestamps
  const [notes, setNotes] = useState<TimestampNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [showNotesPanel, setShowNotesPanel] = useState(false);

  // Throttled progress tracking refs (12 seconds debounce)
  const lastSyncTimeRef = useRef<number>(0);
  const totalWatchedSecondsRef = useRef<number>(0);

  // 1. Fetch short-lived signed media stream URL
  const fetchSignedStream = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/lessons/${lessonId}/stream-url`);
      if (res.data.success) {
        setStreamUrl(resolveApiUrl(res.data.streamUrl));
        setTokenExpiresAt(res.data.expiresAt);
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          'Enrolment Guard: Access denied or stream token expired. Active enrolment required.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSignedStream();
    totalWatchedSecondsRef.current = 0;
    lastSyncTimeRef.current = 0;

    // Load saved notes for this lesson
    const savedNotes = localStorage.getItem(`cw_notes_${lessonId}`);
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch {
        setNotes([]);
      }
    }
  }, [lessonId]);

  // Floating watermark position randomizer every 15 seconds
  useEffect(() => {
    const watermarkInterval = setInterval(() => {
      const top = Math.floor(Math.random() * 65 + 15) + '%';
      const left = Math.floor(Math.random() * 65 + 15) + '%';
      setWatermarkPos({ top, left });
    }, 15000);
    return () => clearInterval(watermarkInterval);
  }, []);

  // 2. Throttled Watch Progress Dispatcher (Every 12s)
  const syncProgressToServer = async (watchedSecs: number, positionSec: number, force = false) => {
    const now = Date.now();
    // Throttle to 12s unless forced (e.g. video pause or unload)
    if (!force && now - lastSyncTimeRef.current < 12000) {
      return;
    }

    lastSyncTimeRef.current = now;

    try {
      const res = await api.post('/progress', {
        courseId,
        lessonId,
        watchedSeconds: Math.floor(watchedSecs),
        lastPositionSec: Math.floor(positionSec)
      });

      if (res.data.success && onProgressUpdated) {
        onProgressUpdated(
          res.data.data.courseProgressPercent,
          res.data.data.isCompleted
        );
      }
    } catch (err) {
      console.warn('Progress sync warning:', err);
    }
  };

  // Video event handlers
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    setCurrentTime(cur);
    totalWatchedSecondsRef.current += 0.5;

    // Trigger throttled progress update
    syncProgressToServer(totalWatchedSecondsRef.current, cur);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
    if (initialPositionSec > 0 && initialPositionSec < videoRef.current.duration) {
      videoRef.current.currentTime = initialPositionSec;
      setCurrentTime(initialPositionSec);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
      // Flush progress on pause
      syncProgressToServer(totalWatchedSecondsRef.current, videoRef.current.currentTime, true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const seekTo = Number(e.target.value);
    videoRef.current.currentTime = seekTo;
    setCurrentTime(seekTo);
  };

  const changeSpeed = (speed: number) => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = speed;
    setPlaybackSpeed(speed);
    setIsSettingsOpen(false);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleFullScreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => console.error(err));
    } else {
      document.exitFullscreen();
    }
  };

  // Format seconds -> MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Add note at current timestamp
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const newNote: TimestampNote = {
      id: Date.now().toString(),
      timestampSec: Math.floor(currentTime),
      text: newNoteText.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...notes, newNote];
    setNotes(updated);
    localStorage.setItem(`cw_notes_${lessonId}`, JSON.stringify(updated));
    setNewNoteText('');
  };

  const deleteNote = (noteId: string) => {
    const updated = notes.filter((n) => n.id !== noteId);
    setNotes(updated);
    localStorage.setItem(`cw_notes_${lessonId}`, JSON.stringify(updated));
  };

  const seekToNote = (sec: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = sec;
      setCurrentTime(sec);
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="space-y-4">
      {/* Video Container */}
      <div
        ref={containerRef}
        className="relative bg-black rounded-2xl overflow-hidden shadow-2xl group border border-slate-800 aspect-video flex items-center justify-center select-none"
      >
        {loading ? (
          <div className="flex flex-col items-center space-y-3 text-slate-300">
            <div className="w-12 h-12 border-4 border-pw-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-semibold tracking-wide">
              Verifying Enrolment & Generating Expiring Signed Stream Token...
            </p>
          </div>
        ) : error ? (
          <div className="p-8 text-center max-w-md space-y-3">
            <div className="w-16 h-16 rounded-full bg-rose-900/40 text-rose-400 mx-auto flex items-center justify-center border border-rose-500/30">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-white">Guarded Content</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{error}</p>
            <button
              onClick={fetchSignedStream}
              className="mt-3 px-4 py-2 bg-pw-primary hover:bg-pw-primaryDark text-white text-xs font-bold rounded-lg shadow"
            >
              Retry Token Verification
            </button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={streamUrl || ''}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
              className="w-full h-full object-contain cursor-pointer"
              playsInline
              preload="metadata"
            />

            {/* Dynamic Floating Watermark (Learner Email & Name) */}
            <div
              style={{ top: watermarkPos.top, left: watermarkPos.left }}
              className="absolute pointer-events-none transition-all duration-1000 ease-in-out z-20"
            >
              <div className="bg-black/35 backdrop-blur-xs text-white/45 text-[11px] font-mono px-3 py-1 rounded-full border border-white/10 flex items-center space-x-1.5 shadow-sm">
                <span>CW SECURE</span>
                <span>•</span>
                <span>{user ? user.email : 'student@chitkarawallah.live'}</span>
              </div>
            </div>

            {/* Expiring Token Badge Indicator */}
            <div className="absolute top-4 left-4 z-20 flex items-center space-x-2 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-semibold text-emerald-400 shadow">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Signed Token Active (5m TTL)</span>
            </div>

            {/* Big Center Play Button Overlay on Pause */}
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-pw-primary hover:bg-pw-primaryDark text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 z-20 cursor-pointer border-2 border-white/20"
                title="Click to Play Educational Lecture"
              >
                <Play className="w-10 h-10 ml-1 fill-white" />
              </button>
            )}

            {/* Player Controls Bar */}
            <div className={`absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 z-30 transition-opacity duration-300 ${!isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
              
              {/* Scrubber Progress Bar */}
              <div className="relative mb-3 flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pw-primary hover:h-2 transition-all"
                />
              </div>

              {/* Bottom Buttons */}
              <div className="flex items-center justify-between text-white text-xs">
                
                {/* Left Controls */}
                <div className="flex items-center space-x-4">
                  <button onClick={togglePlay} className="hover:text-pw-primary transition-colors">
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>

                  <button
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
                      }
                    }}
                    title="Rewind 10s"
                    className="hover:text-amber-400 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <div className="flex items-center space-x-1">
                    <button onClick={toggleMute} className="hover:text-pw-primary transition-colors">
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setVolume(val);
                        if (videoRef.current) videoRef.current.volume = val;
                        setIsMuted(val === 0);
                      }}
                      className="w-14 h-1 bg-white/20 rounded accent-pw-primary cursor-pointer"
                    />
                  </div>

                  <span className="font-mono text-[11px] text-slate-300">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                {/* Right Controls */}
                <div className="flex items-center space-x-3 relative">
                  
                  {/* Take Note Button */}
                  <button
                    onClick={() => setShowNotesPanel(!showNotesPanel)}
                    className="flex items-center space-x-1 px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-md text-[11px] font-semibold transition-colors"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden sm:inline">Note at {formatTime(currentTime)}</span>
                  </button>

                  {/* Speed Settings Button */}
                  <div className="relative">
                    <button
                      onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                      className="flex items-center space-x-1 hover:text-pw-primary px-1.5 py-1 rounded"
                    >
                      <Settings className="w-4 h-4" />
                      <span className="font-bold">{playbackSpeed}x</span>
                    </button>

                    {isSettingsOpen && (
                      <div className="absolute right-0 bottom-8 w-36 bg-slate-900 border border-slate-700 rounded-xl p-2 shadow-2xl text-xs space-y-1 z-40">
                        <div className="font-bold text-slate-400 px-2 py-1 text-[10px] uppercase">
                          Speed
                        </div>
                        {[0.75, 1, 1.25, 1.5, 2].map((s) => (
                          <button
                            key={s}
                            onClick={() => changeSpeed(s)}
                            className={`w-full text-left px-2 py-1 rounded hover:bg-pw-primary transition-colors flex items-center justify-between ${
                              playbackSpeed === s ? 'text-amber-400 font-bold' : 'text-slate-200'
                            }`}
                          >
                            <span>{s}x</span>
                            {playbackSpeed === s && <span>✓</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Fullscreen */}
                  <button onClick={toggleFullScreen} className="hover:text-pw-primary transition-colors">
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Timestamped Notes Drawer Panel */}
      {showNotesPanel && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-slate-800 flex items-center space-x-2">
              <BookmarkPlus className="w-4 h-4 text-amber-500" />
              <span>Timestamped Personal Notes ({notes.length})</span>
            </h4>
            <button
              onClick={() => setShowNotesPanel(false)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Close
            </button>
          </div>

          {/* Add Note Form */}
          <form onSubmit={handleAddNote} className="flex gap-2">
            <span className="px-3 py-2 bg-slate-100 font-mono text-xs font-bold text-slate-700 rounded-lg flex items-center">
              {formatTime(currentTime)}
            </span>
            <input
              type="text"
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Jot down a key formula or concept at this moment..."
              className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-pw-primary"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-xs rounded-lg transition-colors"
            >
              Save Note
            </button>
          </form>

          {/* Saved Notes List */}
          {notes.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {notes.map((n) => (
                <div
                  key={n.id}
                  className="flex items-center justify-between p-2.5 bg-slate-50 hover:bg-purple-50/50 rounded-xl border border-slate-100 text-xs transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => seekToNote(n.timestampSec)}
                      className="px-2 py-1 bg-pw-primary text-white font-mono font-bold rounded text-[10px] hover:bg-pw-primaryDark transition-colors"
                    >
                      ▶ {formatTime(n.timestampSec)}
                    </button>
                    <span className="text-slate-800 font-medium">{n.text}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <span className="text-[10px]">{n.createdAt}</span>
                    <button
                      onClick={() => deleteNote(n.id)}
                      className="hover:text-rose-600 p-1 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">No notes saved for this lecture yet.</p>
          )}
        </div>
      )}
    </div>
  );
};
