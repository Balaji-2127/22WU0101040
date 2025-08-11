const express = require('express');
const router = express.Router();
const ShortUrl = require('../models/shorturl');
const validUrl = require('valid-url');
const axios = require('axios');

// Use dynamic import for nanoid (ESM)
let nanoid;
(async () => {
    const { customAlphabet } = await import('nanoid');
    nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 7);
})();

// POST /shorturls
router.post('/shorturls', async (req, res) => {
    try {
        // Accept both 'url' and 'originalUrl'
        const { url, originalUrl, validity, shortcode } = req.body;
        const inputUrl = url || originalUrl;

        // Validate URL
        if (!inputUrl || !validUrl.isWebUri(inputUrl)) {
            return res.status(400).json({ error: 'Invalid or missing URL.' });
        }

        // Validity in minutes, default 30
        const validityMinutes = Number.isInteger(validity) && validity > 0 ? validity : 30;
        const expiry = new Date(Date.now() + validityMinutes * 60 * 1000);

        let finalShortcode = shortcode;
        if (finalShortcode) {
            // Check if custom shortcode is available
            const exists = await ShortUrl.findOne({ shortcode: finalShortcode });
            if (exists) {
                return res.status(409).json({ error: 'Shortcode already in use.' });
            }
        } else {
            // Generate a unique shortcode
            let unique = false;
            while (!unique) {
                finalShortcode = nanoid();
                unique = !(await ShortUrl.findOne({ shortcode: finalShortcode }));
            }
        }

        // Save to DB
        const shortUrl = new ShortUrl({
            originalUrl: inputUrl,
            shortcode: finalShortcode,
            expiry
        });
        await shortUrl.save();

        res.status(201).json({
            shortLink: `http://localhost:5000/${finalShortcode}`,
            expiry: expiry.toISOString()
        });
    } catch (err) {
        console.error('Error in /shorturls:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// Redirect handler (optional, for completeness)
router.get('/:shortcode', async (req, res) => {
    const { shortcode } = req.params;
    const entry = await ShortUrl.findOne({ shortcode });
    if (!entry) return res.status(404).send('Short URL not found');
    if (new Date() > entry.expiry) return res.status(410).send('Short URL expired');
    res.redirect(entry.originalUrl);
});

// Client-side fetch example (to be removed in production)
// fetch('http://localhost:5000/shorturls', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ url: yourUrl }) // yourUrl should include http:// or https://
// })
// .then(res => res.json())
// .then(data => {
//     // handle shortLink here
// })
// .catch(err => {
//     // handle error here
// });

// Example of using axios for the same request
// const res = await axios.post('http://localhost:5000/shorturls', { url });

module.exports = router;