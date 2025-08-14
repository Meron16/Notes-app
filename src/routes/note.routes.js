import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import { listNotes, createNote, getNote, updateNote, deleteNote } from '../controllers/note.controller.js';

const router = Router();

router.use(requireAuth);          // all routes below require auth
router.get('/', listNotes);       // GET /api/notes
router.post('/', createNote);     // POST /api/notes
router.get('/:id', getNote);      // GET /api/notes/:id
router.patch('/:id', updateNote); // PATCH /api/notes/:id
router.delete('/:id', deleteNote);// DELETE /api/notes/:id

export default router;
