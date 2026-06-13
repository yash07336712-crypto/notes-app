import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/notes";

export const getNotes = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getNoteById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const createNote = async (data) => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const updateNote = async (id, data) => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteNote = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};

export const toggleNote = async (id) => {
  const res = await axios.patch(`${API_URL}/${id}/toggle`);
  return res.data;
};