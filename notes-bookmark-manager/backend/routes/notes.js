const express = require('express');
const router = express.Router();
const { validationResult } = require('express-validator');
const Note = require('../models/Note');
const auth = require('../middleware/auth');
const { noteValidation } = require('../middleware/validation');
const mockDb = require('../utils/mockDb');
const mongoose = require('mongoose');

// @route   POST /api/notes
// @desc    Create a new note
// @access  Private
router.post('/', auth, noteValidation, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, content, tags, isFavorite } = req.body;

        let note;
        if (isMock) {
            note = await mockDb.notes.create({
                title,
                content,
                tags: tags || [],
                isFavorite: isFavorite || false,
                userId: req.userId
            });
        } else {
            note = new Note({
                title,
                content,
                tags: tags || [],
                isFavorite: isFavorite || false,
                userId: req.userId
            });
            await note.save();
        }

        res.status(201).json(note);
    } catch (error) {
        console.error('Create note error:', error);
        res.status(500).json({ error: 'Server error while creating note' });
    }
});

// @route   GET /api/notes
// @desc    Get all notes for the logged-in user with optional search and tag filtering
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const { q, tags, favorites } = req.query;
        let query = { userId: req.userId };

        if (isMock) {
            if (q) query.$text = { $search: q };
            if (tags) {
                const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
                query.tags = { $in: tagArray };
            }
            if (favorites === 'true') query.isFavorite = true;

            const notes = await mockDb.notes.find(query);
            return res.json(notes);
        }

        // MongoDB Path
        if (q) query.$text = { $search: q };
        if (tags) {
            const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
            query.tags = { $in: tagArray };
        }
        if (favorites === 'true') query.isFavorite = true;

        const notes = await Note.find(query).sort({ createdAt: -1 });
        res.json(notes);
    } catch (error) {
        console.error('Get notes error:', error);
        res.status(500).json({ error: 'Server error while fetching notes' });
    }
});

// @route   GET /api/notes/:id
// @desc    Get a single note by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const note = isMock
            ? await mockDb.notes.findOne({ _id: req.params.id, userId: req.userId })
            : await Note.findOne({ _id: req.params.id, userId: req.userId });

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        res.json(note);
    } catch (error) {
        console.error('Get note error:', error);
        res.status(500).json({ error: 'Server error while fetching note' });
    }
});

// @route   PUT /api/notes/:id
// @desc    Update a note
// @access  Private
router.put('/:id', auth, noteValidation, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, content, tags, isFavorite } = req.body;

        if (isMock) {
            const note = await mockDb.notes.findOneAndUpdate(
                { _id: req.params.id, userId: req.userId },
                { title, content, tags: tags || [], isFavorite }
            );
            if (!note) return res.status(404).json({ error: 'Note not found' });
            return res.json(note);
        }

        const note = await Note.findOne({ _id: req.params.id, userId: req.userId });
        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        note.title = title;
        note.content = content;
        note.tags = tags || [];
        if (isFavorite !== undefined) {
            note.isFavorite = isFavorite;
        }

        await note.save();
        res.json(note);
    } catch (error) {
        console.error('Update note error:', error);
        res.status(500).json({ error: 'Server error while updating note' });
    }
});

// @route   DELETE /api/notes/:id
// @desc    Delete a note
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const note = isMock
            ? await mockDb.notes.findOneAndDelete({ _id: req.params.id, userId: req.userId })
            : await Note.findOneAndDelete({ _id: req.params.id, userId: req.userId });

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        res.json({ message: 'Note deleted successfully' });
    } catch (error) {
        console.error('Delete note error:', error);
        res.status(500).json({ error: 'Server error while deleting note' });
    }
});

module.exports = router;
