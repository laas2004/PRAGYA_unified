const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Define your backend URLs for each domain (UPDATED PORTS)
const BACKENDS = {
    hr: 'http://localhost:5001',        // HR Law backend
    citizen: 'http://localhost:5002',   // Citizen Law backend
    company: 'http://localhost:5003'    // Company Law backend
};

// Simple redirect endpoint
app.get('/redirect/:domain', (req, res) => {
    const domain = req.params.domain;
    const url = BACKENDS[domain];
    
    if (url) {
        res.redirect(url);
    } else {
        res.status(404).send('Domain not found');
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'Unified UI is running',
        backends: BACKENDS
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Unified UI server running on http://localhost:${PORT}`);
    console.log('Available domains:');
    console.log(`- HR Law: ${BACKENDS.hr}`);
    console.log(`- Citizen Law: ${BACKENDS.citizen}`);
    console.log(`- Company Law: ${BACKENDS.company}`);
});