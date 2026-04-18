import React, { useState, useRef } from "react";

const EMOJIS = ["🔊","🎵","💥","😂","🎤","🎶","📢","🔔","🎸","🥁","🎹","🎺"];

function getEmoji(name) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) & 0xffff;
  return EMOJIS[h % EMOJIS.length];
}

export default function SoundButton({ sound, onDelete }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const handlePlay = () => {
    // Stop any previous play
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(`/uploads/${sound.filename}`);
    audioRef.current = audio;

    audio.play().catch(() => {});
    setPlaying(true);

    audio.addEventListener("ended", () => setPlaying(false));
    audio.addEventListener("pause", () => setPlaying(false));
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (audioRef.current) audioRef.current.pause();
    onDelete(sound._id);
  };

  return (
    <div
      className={`sound-btn ${playing ? "playing" : ""}`}
      onClick={handlePlay}
      title={`Play: ${sound.displayName}`}
    >
      <button
        className="delete-btn"
        onClick={handleDelete}
        title="Delete"
      >
        ✕
      </button>
      <span className="sound-emoji">{getEmoji(sound.displayName)}</span>
      <span className="sound-name">{sound.displayName}</span>
      {playing && (
        <div className="wave">
          <span /><span /><span />
        </div>
      )}
    </div>
  );
}
