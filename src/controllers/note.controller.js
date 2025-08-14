import { z } from 'zod';
import Note from '../models/Note.js';

const createSchema = z.object({
  title: z.string().min(1),
  content: z.string().optional(),
  pinned: z.boolean().optional()
});

export async function listNotes(req, res, next) {
  try {
    const notes = await Note.find({ user: req.user.id }).sort({ pinned: -1, updatedAt: -1 });
    res.json(notes);
  } catch (err) { next(err); }
}

export async function createNote(req, res, next) {
  try {
    const data = createSchema.parse(req.body);
    const note = await Note.create({ ...data, user: req.user.id });
    res.status(201).json(note);
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(422).json({ message: 'Validation error', errors: err.errors });
    next(err);
  }
}

export async function getNote(req, res, next) {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) { next(err); }
}

export async function updateNote(req, res, next) {
  try {
    const data = createSchema.partial().parse(req.body);
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      data,
      { new: true }
    );
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) {
    if (err instanceof z.ZodError) return res.status(422).json({ message: 'Validation error', errors: err.errors });
    next(err);
  }
}

export async function deleteNote(req, res, next) {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
}
