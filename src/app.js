import express from 'express';
import { logger } from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import { requestId } from './middleware/requestId.js';

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.use(notFound);

export default app;
