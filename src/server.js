import express from 'express';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import yaml from 'js-yaml';
import fs from 'fs';
import authRoutes from './routes/authRoutes.js';
import groupRoutes from './routes/groupRoutes.js';
import dmRoutes from './routes/dmRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const port = process.env.PORT || 3000;
const openapiDocument = yaml.load(fs.readFileSync('./docs/openapi.yaml', 'utf8'));

app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Messaging System API is running'
  });
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

app.use('/api/auth', authRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/dms', dmRoutes);
app.use('/api/messages', messageRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});