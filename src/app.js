const express = require('express');
const songsRouter = require('./routes/songs.routes');
const { info } = require('./controllers/songs.controller');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const methodNotAllowed = require('./middleware/methodNotAllowed');

const app = express();
app.enable('case sensitive routing');
app.enable('strict routing');
app.use(requestId);
app.use(logger);
app.use(express.json({ strict: false }));
app.route('/').head(methodNotAllowed('GET')).get(info).all(methodNotAllowed('GET'));
app.use('/api/songs', songsRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
