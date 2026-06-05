const express = require('express');
const app = express();
const healthRoutes = require('./routes/health.routes');
const gistsRoutes = require('./routes/gists.routes');

app.use('/health', healthRoutes);
app.use('/', gistsRoutes);

module.exports = app;
