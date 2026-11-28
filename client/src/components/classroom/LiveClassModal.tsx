// LiveClassModal: Real-time WebRTC Interactive Classroom
// Developed by Niyati (Roll: 2410991298)
import React, { useState } from 'react';
import { Radio, X, Users, Sparkles, Maximize2, Shield } from 'lucide-react';

interface LiveClassModalProps {
  courseId: string;
  courseTitle: string;
  userName: string;
  onClose: () => void;
}

export const LiveClassModal: React.FC<LiveClassModalProps> = ({
  courseId,
  courseTitle,
  userName,
  onClose
}) => {
  const roomName = `ChitkaraWallah_${courseId.slice(-8)}`;
  // Embed Jitsi Meet WebRTC room
  const jitsiUrl = `https://meet.jit.si/${roomName}#userInfo.displayName="${encodeURIComponent(
    userName
  )}"&config.prejoinPageEnabled=false&config.disableDeepLinking=true`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-5xl h-[88vh] bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col">
        
        {/* Live Top Bar */}
        <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider animate-pulse">
              <Radio className="w-3.5 h-3.5" />
              <span>CW LIVE WEBRTC</span>
            </span>
            <h3 className="font-extrabold text-sm text-white truncate max-w-md">
              {courseTitle} • Interactive Faculty Session
            </h3>
          </div>

          <div className="flex items-center space-x-4">
            <span className="hidden sm:flex items-center space-x-1 text-xs font-bold text-slate-400">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              <span>Room: {roomName}</span>
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* WebRTC Video Stream Iframe */}
        <div className="flex-1 w-full bg-black relative">
          <iframe
            src={jitsiUrl}
            title="Chitkara Wallah Live WebRTC Lecture"
            allow="camera; microphone; fullscreen; display-capture; autoplay"
            className="w-full h-full border-0"
          />
        </div>

      </div>
    </div>
  );
};
