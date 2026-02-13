const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Equipment = sequelize.define('Equipment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
    },
    status: {
        type: DataTypes.ENUM('available', 'out_of_stock'),
        defaultValue: 'available',
    },
    quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
    },
});

module.exports = Equipment;
