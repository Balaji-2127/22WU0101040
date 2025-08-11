const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const Url = require('../models/url');

// Shorten a URL
router.post('/api/shorten', async (req, res) => {
    const { originalUrl } = req.body;
    if (!originalUrl) return res.status(400).json({ error: 'originalUrl required' });

    // Generate a unique shortId
    let shortId;
    let exists = true;
    while (exists) {
        shortId = uuidv4().slice(0, 7);
        exists = await Url.findOne({ shortId });
    }

    const url = new Url({ originalUrl, shortId });
    await url.save();
    res.json({ shortUrl: `http://localhost:5000/${shortId}`, shortId });
});

// Redirect to original URL
router.get('/:shortId', async (req, res) => {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId });
    if (url) {
        url.clicks += 1;
        await url.save();
        return res.redirect(url.originalUrl);
    }
    res.status(404).send('URL not found');
});

// Get stats for a short URL
router.get('/api/stats/:shortId', async (req, res) => {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId });
    if (url) {
        return res.json({ originalUrl: url.originalUrl, clicks: url.clicks, createdAt: url.createdAt });
    }
    res.status(404).json({ error: 'Short URL not found' });
});

module.exports = router;
