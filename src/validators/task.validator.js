import Joi from 'joi';

const taskIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const createTaskSchema = Joi.object({
  title: Joi.string().trim().max(100).required(),

  description: Joi.string().trim().max(500).allow('').optional(),

  status: Joi.string()
    .valid('PENDING', 'IN_PROGRESS', 'COMPLETED')
    .default('PENDING'),

  priority: Joi.string()
    .valid('LOW', 'MEDIUM', 'HIGH')
    .default('MEDIUM'),

  dueDate: Joi.date().iso().optional(),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().trim().max(100).optional(),

  description: Joi.string().trim().max(500).allow('').optional(),

  status: Joi.string()
    .valid('PENDING', 'IN_PROGRESS', 'COMPLETED')
    .optional(),

  priority: Joi.string()
    .valid('LOW', 'MEDIUM', 'HIGH')
    .optional(),

  dueDate: Joi.date().iso().optional(),
}).min(1);

const searchTaskSchema = Joi.object({
  search: Joi.string().trim().max(100).optional(),

  status: Joi.string()
    .valid('PENDING', 'IN_PROGRESS', 'COMPLETED')
    .optional(),

  priority: Joi.string()
    .valid('LOW', 'MEDIUM', 'HIGH')
    .optional(),

  page: Joi.number().integer().min(1).default(1),

  limit: Joi.number().integer().min(1).max(100).default(10),

  sortBy: Joi.string()
    .valid('title', 'status', 'priority', 'dueDate', 'createdAt', 'updatedAt')
    .default('createdAt'),

  sortOrder: Joi.string()
    .valid('asc', 'desc')
    .default('desc'),
});

export {
  taskIdSchema,
  createTaskSchema,
  updateTaskSchema,
  searchTaskSchema,
};