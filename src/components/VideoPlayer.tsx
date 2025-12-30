'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

const ReactPlayer = dynamic(() => import('react-player'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
    </div>
  )
});

interface VideoPlayerProps {
  url: string;
  initialProgress?: number;
  onProgress?: (progress: { played: number; playedSeconds: number; loaded: number; loadedSeconds: number }) => void;
  onEnded?: () => void;
}

export default function VideoPlayer({ url, initialProgress = 0, onProgress, onEnded }: VideoPlayerProps) {
  const playerRef = useRef<any>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [shouldSeek, setShouldSeek] = useState(initialProgress > 0);

  // Handle initial seek when player is ready
  const handleReady = () => {
    setHasLoaded(true);
    if (shouldSeek && playerRef.current) {
      playerRef.current.seekTo(initialProgress, 'seconds');
      setShouldSeek(false); // Only seek once
    }
  };

  return (
    <div className="relative w-full pt-[56.25%] bg-black rounded-lg overflow-hidden shadow-lg">
      <div className="absolute top-0 left-0 w-full h-full">
        {/* @ts-ignore */}
        <ReactPlayer
          ref={playerRef}
          url={url}
          width="100%"
          height="100%"
          controls
          onReady={handleReady}
          onProgress={onProgress}
          onEnded={onEnded}
          progressInterval={5000} // Update every 5 seconds
          config={{
            youtube: {
              playerVars: { showinfo: 1 }
            }
          }}
        />
      </div>
    </div>
  );
}
