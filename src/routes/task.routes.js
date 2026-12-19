import express from 'express';

import {
  createTask,
  getTaskById,
  getTasks,
  updateTask,
  deleteTask,
} from '../controllers/task.controller.js';

import validate from '../middleware/validate.middleware.js';

import {
  taskIdSchema,
  createTaskSchema,
  updateTaskSchema,
  searchTaskSchema,
} from '../validators/task.validator.js';

const router = express.Router();

router.post(
  '/',
  validate(createTaskSchema, 'body'),
  createTask
);

router.get(
  '/',
  validate(searchTaskSchema, 'query'),
  getTasks
);

router.get(
  '/:id',
  validate(taskIdSchema, 'params'),
  getTaskById
);

router.put(
  '/:id',
  validate(taskIdSchema, 'params'),
  validate(createTaskSchema, 'body'),
  updateTask
);

router.patch(
  '/:id',
  validate(taskIdSchema, 'params'),
  validate(updateTaskSchema, 'body'),
  updateTask
);

router.delete(
  '/:id',
  validate(taskIdSchema, 'params'),
  deleteTask
);

export default router;