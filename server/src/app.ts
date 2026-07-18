import express, { type Express } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { env } from './config/env.js';
import router from './routes/index.js';

const app: Express = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cors({
    origin: env.CLIENT_URL
}));
app.use("/api/v1", router);

export default app;