const Request = require('../models/Request');
const Equipment = require('../models/Equipment');
const User = require('../models/User');

exports.createRequest = async (req, res) => {
    try {
        const { equipmentId } = req.body;
        const request = await Request.create({
            UserId: req.user.id,
            EquipmentId: equipmentId,
            status: 'pending'
        });
        res.status(201).json(request);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getRequests = async (req, res) => {
    try {
        const whereClause = req.user.role === 'admin' ? {} : { UserId: req.user.id };
        const requests = await Request.findAll({
            where: whereClause,
            include: [User, Equipment]
        });
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const request = await Request.findByPk(req.params.id);
        if (!request) return res.status(404).json({ error: 'Request not found' });

        request.status = status;
        await request.save();
        res.json(request);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
