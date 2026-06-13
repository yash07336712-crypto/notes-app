import express from "express";
import {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
  toggleComplete,
} from "../controllers/noteController.js";

const router = express.Router();

router.get("/", getNotes);

router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNote);

router.patch("/:id/toggle", toggleComplete);

router.delete("/:id", deleteNote);

export default router;
