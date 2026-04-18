import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import * as api from "../api/soundApi";

export default function useSounds() {
  const [sounds, setSounds] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSounds = useCallback(async () => {
    try {
      const { data } = await api.getAllSounds();
      setSounds(data);
    } catch {
      toast.error("Failed to load sounds");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSounds();
  }, [fetchSounds]);

  const uploadSound = async (files) => {
    const toastId = toast.loading(`Uploading ${files.length} file(s)...`);
    let successCount = 0;

    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append("audio", file);
        const { data } = await api.uploadSound(formData);
        setSounds((prev) => [data, ...prev]);
        successCount++;
      } catch {
        toast.error(`Failed to upload: ${file.name}`);
      }
    }

    if (successCount > 0) {
      toast.success(`${successCount} sound(s) uploaded!`, { id: toastId });
    } else {
      toast.dismiss(toastId);
    }
  };

  const deleteSound = async (id) => {
    try {
      await api.deleteSound(id);
      setSounds((prev) => prev.filter((s) => s._id !== id));
      toast.success("Sound deleted");
    } catch {
      toast.error("Failed to delete sound");
    }
  };

  return { sounds, loading, uploadSound, deleteSound };
}
