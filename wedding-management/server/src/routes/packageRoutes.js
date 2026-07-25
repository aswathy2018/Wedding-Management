const express = require('express');
const packageController = require('../controllers/packageController');

const router = express.Router();

router.get('/', packageController.getAllPackages);
router.post('/', packageController.createPackage);
router.delete('/:id', packageController.deletePackage);

module.exports = router;
