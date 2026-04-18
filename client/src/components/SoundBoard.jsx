import React, { useState } from "react";
import SoundButton from "./SoundButton";

export default function SoundBoard({ sounds, onDelete }) {
  const [search, setSearch] = useState("");

  const filtered = sounds.filter((s) =>
    s.displayName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="soundboard">
      <div className="search-row">
        <input
          className="search-input"
          type="text"
          placeholder="Search sounds..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="clear-search" onClick={() => setSearch("")}>
            Clear
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          {sounds.length === 0
            ? "Upload some audio files to get started!"
            : "No sounds match your search."}
        </div>
      ) : (
        <div className="sound-grid">
          {filtered.map((sound) => (
            <SoundButton key={sound._id} sound={sound} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
