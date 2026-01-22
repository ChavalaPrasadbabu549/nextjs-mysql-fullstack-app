import { connectDB } from "./config/db";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";
import router from "./route/router";
import swaggerUi from 'swagger-ui-express'
import swaggerOutput from './swagger/swagger-output.json'

dotenv.config();
connectDB();

const app = express();
const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:9000",
];
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
            // console.log("Allowed by CORS:", origin);
        } else {
            // console.log("Blocked by CORS:", origin);
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

const server = createServer(app);

app.use("/", router);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerOutput))

const PORT = process.env.PORT || 9000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

server.on("error", (err: any) => {
    if (err.code === "EADDRINUSE") {
        console.error(`⚠️ Port ${PORT} already in use. Waiting for nodemon restart...`);
    } else {
        console.error(err);
    }
});


export default server;