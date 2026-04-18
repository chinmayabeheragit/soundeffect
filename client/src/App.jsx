import React from "react";
import SoundBoard from "./components/SoundBoard";
import UploadPanel from "./components/UploadPanel";
import useSounds from "./hooks/useSounds";
import "./styles/index.css";

export default function App() {
  const { sounds, loading, uploadSound, deleteSound } = useSounds();

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🔊 Soundboard</h1>
        <span className="app-count">{sounds.length} sound{sounds.length !== 1 ? "s" : ""}</span>
      </header>

      <UploadPanel onUpload={uploadSound} />

      {loading ? (
        <div className="loading">Loading sounds...</div>
      ) : (
        <SoundBoard sounds={sounds} onDelete={deleteSound} />
      )}
    </div>
  );
}
