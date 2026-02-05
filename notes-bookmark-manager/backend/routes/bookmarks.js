const express = require('express');
const router = express.Router();
const { validationResult } = require('express-validator');
const Bookmark = require('../models/Bookmark');
const auth = require('../middleware/auth');
const { bookmarkValidation } = require('../middleware/validation');
const { fetchPageTitle } = require('../utils/metadataFetcher');
const mockDb = require('../utils/mockDb');
const mongoose = require('mongoose');

// @route   POST /api/bookmarks
// @desc    Create a new bookmark
// @access  Private
router.post('/', auth, bookmarkValidation, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        let { url, title, description, tags, isFavorite } = req.body;

        // Auto-fetch title if not provided
        if (!title || title.trim() === '') {
            title = await fetchPageTitle(url);
        }

        let bookmark;
        if (isMock) {
            bookmark = await mockDb.bookmarks.create({
                url,
                title,
                description: description || '',
                tags: tags || [],
                isFavorite: isFavorite || false,
                userId: req.userId
            });
        } else {
            bookmark = new Bookmark({
                url,
                title,
                description: description || '',
                tags: tags || [],
                isFavorite: isFavorite || false,
                userId: req.userId
            });
            await bookmark.save();
        }

        res.status(201).json(bookmark);
    } catch (error) {
        console.error('Create bookmark error:', error);
        res.status(500).json({ error: 'Server error while creating bookmark' });
    }
});

// @route   GET /api/bookmarks
// @desc    Get all bookmarks for the logged-in user with optional search and tag filtering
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

            const bookmarks = await mockDb.bookmarks.find(query);
            return res.json(bookmarks);
        }

        // Text search
        if (q) {
            query.$text = { $search: q };
        }

        // Tag filtering
        if (tags) {
            const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
            query.tags = { $in: tagArray };
        }

        // Favorites filter
        if (favorites === 'true') {
            query.isFavorite = true;
        }

        const bookmarks = await Bookmark.find(query).sort({ createdAt: -1 });
        res.json(bookmarks);
    } catch (error) {
        console.error('Get bookmarks error:', error);
        res.status(500).json({ error: 'Server error while fetching bookmarks' });
    }
});

// @route   GET /api/bookmarks/:id
// @desc    Get a single bookmark by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const bookmark = isMock
            ? await mockDb.bookmarks.findOne({ _id: req.params.id, userId: req.userId })
            : await Bookmark.findOne({ _id: req.params.id, userId: req.userId });

        if (!bookmark) {
            return res.status(404).json({ error: 'Bookmark not found' });
        }

        res.json(bookmark);
    } catch (error) {
        console.error('Get bookmark error:', error);
        res.status(500).json({ error: 'Server error while fetching bookmark' });
    }
});

// @route   PUT /api/bookmarks/:id
// @desc    Update a bookmark
// @access  Private
router.put('/:id', auth, bookmarkValidation, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { url, title, description, tags, isFavorite } = req.body;

        if (isMock) {
            const bookmark = await mockDb.bookmarks.findOneAndUpdate(
                { _id: req.params.id, userId: req.userId },
                { url, title, description, tags: tags || [], isFavorite }
            );
            if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
            return res.json(bookmark);
        }

        const bookmark = await Bookmark.findOne({ _id: req.params.id, userId: req.userId });

        if (!bookmark) {
            return res.status(404).json({ error: 'Bookmark not found' });
        }

        bookmark.url = url;
        bookmark.title = title;
        bookmark.description = description || '';
        bookmark.tags = tags || [];
        if (isFavorite !== undefined) {
            bookmark.isFavorite = isFavorite;
        }

        await bookmark.save();
        res.json(bookmark);
    } catch (error) {
        console.error('Update bookmark error:', error);
        res.status(500).json({ error: 'Server error while updating bookmark' });
    }
});

// @route   DELETE /api/bookmarks/:id
// @desc    Delete a bookmark
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const isMock = mongoose.connection.readyState !== 1;
        const bookmark = isMock
            ? await mockDb.bookmarks.findOneAndDelete({ _id: req.params.id, userId: req.userId })
            : await Bookmark.findOneAndDelete({ _id: req.params.id, userId: req.userId });

        if (!bookmark) {
            return res.status(404).json({ error: 'Bookmark not found' });
        }

        res.json({ message: 'Bookmark deleted successfully' });
    } catch (error) {
        console.error('Delete bookmark error:', error);
        res.status(500).json({ error: 'Server error while deleting bookmark' });
    }
});

module.exports = router;
