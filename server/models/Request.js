const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');
const Equipment = require('./Equipment');

const Request = sequelize.define('Request', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected'),
        defaultValue: 'pending',
    },
    requestDate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
});

// Associations
User.hasMany(Request);
Request.belongsTo(User);
Equipment.hasMany(Request);
Request.belongsTo(Equipment);

module.exports = Request;
