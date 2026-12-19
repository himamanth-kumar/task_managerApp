import * as taskService from '../services/task.service.js';
import asyncHandler from '../utils/async-handler.js';
import successResponse from '../utils/api-response.js';

const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body);

  return successResponse(res, 201, task, 'Task created successfully');
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id);

  return successResponse(res, 200, task);
});

const getTasks = asyncHandler(async (req, res) => {
  const result = await taskService.getTasks(req.validatedQuery);

  return successResponse(res, 200, {
    tasks: result.tasks,
    pagination: {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    },
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);

  return successResponse(res, 200, task, 'Task updated successfully');
});

const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id);

  return res.status(204).send();
});

export {
  createTask,
  getTaskById,
  getTasks,
  updateTask,
  deleteTask,
};