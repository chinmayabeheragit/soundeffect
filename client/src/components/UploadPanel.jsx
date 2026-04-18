import React, { useRef, useState } from "react";

export default function UploadPanel({ onUpload }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    const audioFiles = Array.from(files).filter((f) =>
      f.type.startsWith("audio/")
    );
    if (audioFiles.length === 0) return;
    onUpload(audioFiles);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div
      className={`upload-zone ${dragging ? "dragging" : ""}`}
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        multiple
        style={{ display: "none" }}
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div className="upload-icon">⬆</div>
      <p className="upload-label">Drop audio files here or click to browse</p>
      <p className="upload-sub">MP3, WAV, OGG, M4A — any size</p>
    </div>
  );
}
