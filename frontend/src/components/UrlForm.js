import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';
import axios from 'axios';

function UrlForm() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/shorturls', { url });
      setShortUrl(res.data.shortLink);
    } catch (err) {
      alert('Invalid URL');
    }
  };

  return (
    <div>
      <TextField
        label="Enter URL"
        fullWidth
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <Button variant="contained" onClick={handleSubmit} style={{ marginTop: '1rem' }}>
        Shorten
      </Button>
      {shortUrl && <p>Shortened URL: <a href={shortUrl}>{shortUrl}</a></p>}
    </div>
  );
}

export default UrlForm;
