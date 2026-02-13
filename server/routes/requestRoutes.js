const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

router.post('/', verifyToken, requestController.createRequest);
router.get('/', verifyToken, requestController.getRequests);
router.put('/:id', verifyToken, verifyAdmin, requestController.updateRequestStatus);

module.exports = router;
