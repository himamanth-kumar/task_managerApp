import express from 'express';
import helmet from 'helmet';

import correlationId from './middleware/correlation-id.middleware.js';
import requestLogger from './middleware/request-logger.middleware.js';
import taskRoutes from './routes/task.routes.js';
import healthRoutes from './routes/health.routes.js';
import notFoundHandler from './middleware/not-found.middleware.js';
import errorHandler from './middleware/error.middleware.js';

const app = express();

app.disable('x-powered-by');

app.use(helmet());
app.use(express.json({ limit: '10kb' }));

app.use(correlationId);
app.use(requestLogger);

app.use('/health', healthRoutes);
app.use('/api/v1/tasks', taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;