const express = require('express');
const galleryController = require('../controllers/galleryController');

const router = express.Router();

router.get('/', galleryController.getAllGalleryItems);
router.post('/', galleryController.createGalleryItem);

module.exports = router;
