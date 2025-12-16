import dotenv from 'dotenv';
dotenv.config();

export const env = {
    port: process.env.PORT,
    dbUri: process.env.DB_URI,
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET
};