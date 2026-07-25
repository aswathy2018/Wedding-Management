const express = require('express');
const artistController = require('../controllers/artistController');

const router = express.Router();

router.get('/', artistController.getAllArtists);
router.get('/:id', artistController.getArtistById);
router.post('/', artistController.createArtist);

module.exports = router;
