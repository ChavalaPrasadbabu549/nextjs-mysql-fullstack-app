import swaggerAutogen from 'swagger-autogen';
import dotenv from "dotenv";
dotenv.config();

const host = process.env.DOMAIN ? process.env.DOMAIN.replace(/^https?:\/\//, '') : 'localhost:9000';

const doc = {
    info: {
        title: 'Next.js API',
        description: 'Auto-generated API Documentation',
        version: '1.0.0'
    },
    host: host,
    basePath: '/',
    schemes: ['http', 'https'],
};

const outputFile = './src/swagger/swagger-output.json';
const endpointsFiles = ['./src/server.ts'];

swaggerAutogen()(outputFile, endpointsFiles, doc);
