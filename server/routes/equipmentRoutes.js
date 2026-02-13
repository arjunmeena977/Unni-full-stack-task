const express = require('express');
const router = express.Router();
const equipmentController = require('../controllers/equipmentController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, equipmentController.getAllEquipment);
router.post('/', verifyToken, verifyAdmin, equipmentController.createEquipment);

module.exports = router;
