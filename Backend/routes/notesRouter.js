import express from 'express';
const router = express.Router();

import { getNotes , addNotes , getSingleNotes , deleteNote , editNotes } from '../controllers/noteController.js';

router.get("/", getNotes);
router.post("/", addNotes);
router.get("/:id", getSingleNotes);
router.delete("/:id", deleteNote);
router.put("/edit/:id", editNotes);

export default router;
