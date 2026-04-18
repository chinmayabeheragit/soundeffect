import axios from "axios";

const BASE = "/api/sounds";

export const getAllSounds = () => axios.get(BASE);

export const uploadSound = (formData) =>
  axios.post(BASE, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteSound = (id) => axios.delete(`${BASE}/${id}`);
