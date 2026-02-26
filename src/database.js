import { Sequelize } from 'sequelize';
import 'dotenv/config';


const { DB_HOST,
    DB_USER,
    DB_PASSWORD,
    DB_NAME,
    DB_PORT } = process.env;

if (!DB_HOST || !DB_USER || !DB_PASSWORD || !DB_NAME || !DB_PORT) {
    throw new Error('Database configuration is missing in environment variables');
}

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'postgres',
});


export const connectionDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected");
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
}