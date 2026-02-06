const express = require('express');

const appMiddleware = [
    // Body parsing
    express.json({ limit: '10mb' }),
    express.urlencoded({ extended: true, limit: '10mb' }),
    
    // Additional security headers (Helmet covers most, but these are extras)
    (req, res, next) => {
        // Helmet already handles these, but keeping for explicit control
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('X-Frame-Options', 'DENY');
        next();
    }
];

module.exports = appMiddleware;