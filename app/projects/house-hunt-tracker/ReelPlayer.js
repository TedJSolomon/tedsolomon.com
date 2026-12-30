'use client';

import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';

const VIDEO = '/projects/house-hunt-tracker/reel.mp4';
const STILL = '/projects/house-hunt-tracker/reel-still.jpg';

const IDLE = 'Has music. Reads fine with the sound off.';
const LOADING = 'Loading the reel...';
const FAILED = "The reel didn't load. Check your connection, then tap play again.";

function PlayChip() {
  return (
    <span className="hht-chip" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M3 1.5v13l11-6.5z" />
      </svg>
      45 sec
    </span>
  );
}

export default function ReelPlayer() {
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState(IDLE);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const buttonRef = useRef(null);

  function play() {
    // The video has to exist and start within the tap, or browsers block sound.
    if (!videoRef.current) {
      flushSync(() => {
        setStarted(true);
        setStatus(LOADING);
      });
    }
    const video = videoRef.current;
    video.focus({ preventScroll: true });
    video.play()?.catch(() => {
      // Autoplay blocked: the player keeps its own controls.
      if (video.isConnected && !video.error) setStatus(IDLE);
    });
  }

  function handleError() {
    const hadFocus = frameRef.current.contains(document.activeElement);
    flushSync(() => {
      setStarted(false);
      setStatus(FAILED);
    });
    if (hadFocus) buttonRef.current.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="hht-reel" ref={frameRef}>
        <button
          ref={buttonRef}
          className="hht-play"
          type="button"
          aria-label="Play the reel, 45 seconds, with sound"
          onClick={play}
          hidden={started}
        >
          <Image src={STILL} width={1600} height={900} sizes="(max-width: 768px) 100vw, 840px" alt="" />
          <PlayChip />
        </button>

        {started && (
          <video
            ref={videoRef}
            src={VIDEO}
            poster={STILL}
            controls
            playsInline
            preload="none"
            tabIndex={0}
            aria-label="House Hunt Tracker reel, 45 seconds"
            onError={handleError}
            onWaiting={() => setStatus(LOADING)}
            onPlaying={() => setStatus(IDLE)}
          />
        )}

        <noscript>
          <a className="hht-play" href={VIDEO} aria-label="Watch the reel video, 45 seconds, with sound">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={STILL} width="1600" height="900" alt="" />
            <PlayChip />
          </a>
          <style>{'.hht-reel > button { display: none; }'}</style>
        </noscript>
      </div>
      <p className={`hht-reel-meta${status === FAILED ? ' hht-err' : ''}`} role="status">
        {status}
      </p>
    </>
  );
}
