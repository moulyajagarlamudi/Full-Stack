const { body } = require('express-validator');

const noteValidation = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Title is required')
        .isLength({ max: 200 })
        .withMessage('Title must be less than 200 characters'),
    body('content')
        .trim()
        .notEmpty()
        .withMessage('Content is required'),
    body('tags')
        .optional()
        .isArray()
        .withMessage('Tags must be an array'),
    body('isFavorite')
        .optional()
        .isBoolean()
        .withMessage('isFavorite must be a boolean')
];

const bookmarkValidation = [
    body('url')
        .trim()
        .notEmpty()
        .withMessage('URL is required')
        .isURL({ protocols: ['http', 'https'], require_protocol: true })
        .withMessage('Please provide a valid URL'),
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Title is required')
        .isLength({ max: 200 })
        .withMessage('Title must be less than 200 characters'),
    body('description')
        .optional()
        .trim(),
    body('tags')
        .optional()
        .isArray()
        .withMessage('Tags must be an array'),
    body('isFavorite')
        .optional()
        .isBoolean()
        .withMessage('isFavorite must be a boolean')
];

const registerValidation = [
    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please provide a valid email'),
    body('password')
        .trim()
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
];

const loginValidation = [
    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please provide a valid email'),
    body('password')
        .trim()
        .notEmpty()
        .withMessage('Password is required')
];

module.exports = {
    noteValidation,
    bookmarkValidation,
    registerValidation,
    loginValidation
};
