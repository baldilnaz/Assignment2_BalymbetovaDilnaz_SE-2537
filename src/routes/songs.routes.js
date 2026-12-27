const express = require('express');
const controller = require('../controllers/songs.controller');
const { validateSong } = require('../models/songs.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const router = express.Router({ caseSensitive: true, strict: true });

router.route('/')
  .head(methodNotAllowed('GET, POST'))
  .get(controller.list)
  .post(validate(validateSong), controller.create)
  .all(methodNotAllowed('GET, POST'));

router.route('/:id')
  .head(methodNotAllowed('GET, PUT, PATCH, DELETE'))
  .get(controller.get)
  .put(validate(validateSong), controller.replace)
  .patch(validate(validateSong, true), controller.patch)
  .delete(controller.remove)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;
