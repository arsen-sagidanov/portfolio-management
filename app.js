const express = require('express');

const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use('/api/profiles', profileRoutes);

app.use((req, res, next) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        error: statusCode === 400
            ? 'Invalid request data'
            : 'Internal server error'
    });
});

module.exports = app;