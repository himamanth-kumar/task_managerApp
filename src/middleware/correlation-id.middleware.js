import { randomUUID } from 'crypto';

const correlationId = (req, res, next) => {
  const id = req.headers['x-correlation-id'] || randomUUID();

  req.id = id;

  res.setHeader('X-Correlation-Id', id);

  next();
};

export default correlationId;