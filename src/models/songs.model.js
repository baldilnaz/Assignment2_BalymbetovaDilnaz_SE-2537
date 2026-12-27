const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const dataFile = path.join(__dirname, '../../data/songs.json');

const ALLOWED_FIELDS = ['title', 'artist', 'genre', 'durationSec'];

function validateSong(input, { partial = false } = {}) {
  const errors = [];

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return ['body must be a JSON object'];
  }

  for (const field of ALLOWED_FIELDS) {
    if (partial && !Object.prototype.hasOwnProperty.call(input, field)) continue;

    if (!partial && !Object.prototype.hasOwnProperty.call(input, field)) {
      errors.push(`${field} is required`);
      continue;
    }

    const value = input[field];

    if (field === 'title' || field === 'artist' || field === 'genre') {
      if (typeof value !== 'string' || value.trim().length === 0) {
        errors.push(`${field} must be a non-empty string`);
      }
    } else if (field === 'durationSec') {
      if (!Number.isInteger(value) || value <= 0) {
        errors.push('durationSec must be an integer greater than 0');
      }
    }
  }

  if (partial && !ALLOWED_FIELDS.some((field) =>
    Object.prototype.hasOwnProperty.call(input, field)
  )) {
    errors.push('at least one valid field must be provided');
  }

  return errors;
}

function pickSongFields(input) {
  const result = {};
  for (const field of ALLOWED_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(input, field)) {
      result[field] = input[field];
    }
  }
  return result;
}


async function readAll() {
  return JSON.parse(await fs.readFile(dataFile, 'utf8'));
}

async function writeAll(songs) {
  await fs.writeFile(dataFile, JSON.stringify(songs, null, 2) + '\n', 'utf8');
}

async function findAll(artist) {
  const songs = await readAll();
  if (artist === undefined) return songs;
  if (typeof artist !== 'string') return [];
  return songs.filter(song => song.artist.toLowerCase() === artist.toLowerCase());
}

async function findById(id) {
  const songs = await readAll();
  return songs.find(song => song.id === id);
}

async function create(input) {
  const songs = await readAll();
  const now = new Date().toISOString();
  const song = { id: randomUUID(), ...pickSongFields(input), createdAt: now, updatedAt: now };
  songs.push(song);
  await writeAll(songs);
  return song;
}

async function update(id, input, partial = false) {
  const songs = await readAll();
  const index = songs.findIndex(song => song.id === id);
  if (index === -1) return null;
  const current = songs[index];
  const song = {
    ...(partial ? current : { id: current.id, createdAt: current.createdAt }),
    ...pickSongFields(input),
    updatedAt: new Date().toISOString()
  };
  songs[index] = song;
  await writeAll(songs);
  return song;
}

async function remove(id) {
  const songs = await readAll();
  const index = songs.findIndex(song => song.id === id);
  if (index === -1) return false;
  songs.splice(index, 1);
  await writeAll(songs);
  return true;
}

module.exports = { validateSong, findAll, findById, create, update, remove };
