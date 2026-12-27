const Song = require('../models/songs.model');

function notFound(res) {
  return res.status(404).json({ error: { status: 404, message: 'Song not found' } });
}

function info(req, res) {
  res.json({
    name: 'Balymbetova Dilnaz', group: 'SE-2537', variant: 7, resource: 'Songs',
    endpoints: ['GET /api/songs', 'GET /api/songs/:id', 'POST /api/songs',
      'PUT /api/songs/:id', 'PATCH /api/songs/:id', 'DELETE /api/songs/:id']
  });
}

async function list(req, res) {
  const artist = Array.isArray(req.query.artist) ? req.query.artist[0] : req.query.artist;
  const songs = await Song.findAll(artist);
  res.json({ count: songs.length, data: songs });
}

async function get(req, res) {
  const song = await Song.findById(req.params.id);
  if (!song) return notFound(res);
  res.json({ data: song });
}

async function create(req, res) {
  const song = await Song.create(req.body);
  res.set('Location', `/api/songs/${song.id}`).status(201).json({ data: song });
}

async function replace(req, res) {
  const song = await Song.update(req.params.id, req.body);
  if (!song) return notFound(res);
  res.json({ data: song });
}

async function patch(req, res) {
  const song = await Song.update(req.params.id, req.body, true);
  if (!song) return notFound(res);
  res.json({ data: song });
}

async function remove(req, res) {
  if (!await Song.remove(req.params.id)) return notFound(res);
  res.status(204).end();
}

module.exports = { info, list, get, create, replace, patch, remove };
