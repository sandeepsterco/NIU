"use client";

import { useEffect, useRef, useState } from "react";

interface IVideoCard {
  src: string;
  name: string;
  role: string;
  isEmbed?: boolean;
  poster?: string;
}

export default function VideoCard({ src, name, role, isEmbed = false, poster }: IVideoCard) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Auto play/pause when the video enters or leaves the screen
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video?.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    video.currentTime = ((e.clientX - rect.left) / rect.width) * video.duration;
  };

  return (
    <div className="video_wrap">
      <video
        ref={videoRef}
        src={src}
        className="auto-video"
        muted
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress((v.currentTime / v.duration) * 100);
        }}
      />
      <div className={`center-play-btn ${playing ? "hide" : ""}`} onClick={toggle}></div>
      <div className="custom-container custom-videocontol">
        <div className="controls swiper-no-swiping">
          <button type="button" aria-label="Play or pause" className={`control-btn ${playing ? "pause" : ""}`} onClick={toggle}></button>
          <div className="progcont_wrap">
            <div className="progress-container" onClick={seek}>
              <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>
      </div>
      <div className="caption">
        <blockquote>{name}</blockquote>
        <p>{role}</p>
      </div>
    </div>
  );
}