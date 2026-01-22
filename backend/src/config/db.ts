import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const sequelize = new Sequelize(
    process.env.DB_NAME as string,
    process.env.DB_USER as string,
    process.env.DB_PASSWORD as string,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: process.env.NODE_ENV !== 'production' ? false : false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        },
        timezone: '+05:30',
        dialectOptions: {
            decimalNumbers: true
        },
        benchmark: true,
    }
);

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to database');
        await sequelize.sync();
        console.log('Database synced');
    } catch (error: any) {
        console.error('Error connecting to database', error);
        process.exit(1);
    }
}

export default sequelize;
