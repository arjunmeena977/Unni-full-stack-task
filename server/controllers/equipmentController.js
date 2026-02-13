const Equipment = require('../models/Equipment');

exports.getAllEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.findAll();
        res.json(equipment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createEquipment = async (req, res) => {
    try {
        const { name, description, quantity } = req.body;
        const equipment = await Equipment.create({ name, description, quantity });
        res.status(201).json(equipment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
