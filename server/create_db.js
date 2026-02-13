const sequelize = require('./config/db');

const createDb = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');
        // Sync models
        await sequelize.sync({ force: false });
        console.log('Database synced successfully.');
    } catch (err) {
        console.error('Unable to connect to the database:', err);
    }
};

createDb();
