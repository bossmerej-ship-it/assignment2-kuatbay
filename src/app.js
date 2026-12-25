import express from 'express';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import { requestId } from './middleware/requestId.js';
import coursesRoutes from './routes/courses.routes.js';
import infoRoutes from './routes/info.routes.js';

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.use('/', infoRoutes);
app.use('/api/courses', coursesRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
