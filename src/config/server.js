const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON bodies
app.use(morgan('dev')); // Logging middleware

module.exports = app;
