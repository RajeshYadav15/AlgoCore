import { useState, useRef, useEffect } from "react";

import { Pause, Play, Volume2 } from "lucide-react";

const Editorial = ({ secureUrl, thumbnailUrl, duration }) => {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);

  const [isHovering, setIsHovering] = useState(false);

  // FORMAT TIME

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // PLAY / PAUSE

  const togglePlayPause = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  // UPDATE TIME

  useEffect(() => {
    const video = videoRef.current;

    const handleTimeUpdate = () => {
      if (video) {
        setCurrentTime(video.currentTime);
      }
    };

    const handleVideoEnd = () => {
      setIsPlaying(false);
    };

    if (video) {
      video.addEventListener("timeupdate", handleTimeUpdate);

      video.addEventListener("ended", handleVideoEnd);
    }

    return () => {
      if (video) {
        video.removeEventListener("timeupdate", handleTimeUpdate);

        video.removeEventListener("ended", handleVideoEnd);
      }
    };
  }, []);

  return (
    <div className="w-full">
      {/* VIDEO WRAPPER */}

      <div
        className="relative w-full h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* VIDEO */}

        <video
          ref={videoRef}
          src={secureUrl}
          poster={thumbnailUrl || secureUrl?.replace(".mp4", ".jpg")}
          onClick={togglePlayPause}
          className="w-full h-full object-contain bg-black cursor-pointer"
        />

        {/* CENTER PLAY BUTTON */}

        {!isPlaying && (
          <button
            onClick={togglePlayPause}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-20 h-20 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center hover:scale-105 transition-all duration-300">
              <Play size={34} className="text-white ml-1" fill="white" />
            </div>
          </button>
        )}

        {/* CONTROLS */}

        <div
          className={`absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-all duration-300 ${
            isHovering || !isPlaying ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* SEEK BAR */}

          <input
            type="range"
            min="0"
            max={videoRef.current?.duration || duration || 0}
            value={currentTime}
            step="0.1"
            onChange={(e) => {
              const newTime = Number(e.target.value);

              setCurrentTime(newTime);

              if (videoRef.current) {
                videoRef.current.currentTime = newTime;
              }
            }}
            className="w-full h-1 rounded-full cursor-pointer mb-4 accent-cyan-400"
          />

          {/* BOTTOM CONTROLS */}

          <div className="flex items-center justify-between">
            {/* LEFT */}

            <div className="flex items-center gap-4">
              {/* PLAY BUTTON */}

              <button
                onClick={togglePlayPause}
                className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all duration-300"
              >
                {isPlaying ? (
                  <Pause size={18} className="text-white" />
                ) : (
                  <Play size={18} className="text-white ml-0.5" fill="white" />
                )}
              </button>

              {/* TIME */}

              <div className="flex items-center gap-2 text-sm text-white/80">
                <Volume2 size={15} />

                <span>
                  {formatTime(currentTime)} / {formatTime(duration || 0)}
                </span>
              </div>
            </div>

            {/* RIGHT */}

            <div className="px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-medium">
              Editorial
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editorial;
