import * as taskRepository from '../repositories/task.repository.js';
import AppError from '../utils/app-error.js';

const createTask = async (taskData) => {
  return await taskRepository.createTask(taskData);
};

const getTaskById = async (id) => {
  const task = await taskRepository.findTaskById(id);

  if (!task) {
    throw new AppError('Task not found', 404, 'TASK_NOT_FOUND');
  }

  return task;
};

const getTasks = async (query) => {
  return await taskRepository.findTasks(query);
};

const updateTask = async (id, taskData) => {
  const task = await taskRepository.updateTask(id, taskData);

  if (!task) {
    throw new AppError('Task not found', 404, 'TASK_NOT_FOUND');
  }

  return task;
};

const deleteTask = async (id) => {
  const task = await taskRepository.deleteTask(id);

  if (!task) {
    throw new AppError('Task not found', 404, 'TASK_NOT_FOUND');
  }

  return task;
};

export {
  createTask,
  getTaskById,
  getTasks,
  updateTask,
  deleteTask,
};