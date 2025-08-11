import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';

function UrlStats() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/stats')
      .then(res => setStats(res.data))
      .catch(err => console.error('Failed to fetch stats:', err));
  }, []);

  return (
    <div style={{ marginTop: '2rem' }}>
      <Typography variant="h6" gutterBottom>URL Statistics</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Original URL</TableCell>
              <TableCell>Short URL</TableCell>
              <TableCell>Visits</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats.map((url, index) => (
              <TableRow key={index}>
                <TableCell>{url.originalUrl}</TableCell>
                <TableCell>
                  <a href={`http://localhost:5000/${url.shortCode}`} target="_blank" rel="noopener noreferrer">
                    {`/${url.shortCode}`}
                  </a>
                </TableCell>
                <TableCell>{url.visits}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default UrlStats;
