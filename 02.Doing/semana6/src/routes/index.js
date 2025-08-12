import express from 'express';
import taskRoutes from './taskRoutes.js';
import userRoutes from './userRoutes.js';

const routes = express.Router(); 


routes.use(taskRoutes);
routes.use(userRoutes);

export default routes;