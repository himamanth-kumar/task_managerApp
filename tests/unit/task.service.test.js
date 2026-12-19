import { jest } from '@jest/globals';

jest.unstable_mockModule(
    '../../src/repositories/task.repository.js',
    () => ({
        createTask: jest.fn(),
        findTaskById: jest.fn(),
        findTasks: jest.fn(),
        updateTask: jest.fn(),
        deleteTask: jest.fn(),
    })
);

const taskRepository = await import(
    '../../src/repositories/task.repository.js'
);

const taskService = await import(
    '../../src/services/task.service.js'
);

describe('Task Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should create a task', async () => {
        const taskData = {
            title: 'Build Express API',
            status: 'PENDING',
            priority: 'HIGH',
        };

        const createdTask = {
            _id: '6891abc12345678901234567',
            ...taskData,
        };

        taskRepository.createTask.mockResolvedValue(createdTask);

        const result = await taskService.createTask(taskData);

        expect(taskRepository.createTask).toHaveBeenCalledWith(taskData);
        expect(result).toEqual(createdTask);
    });

    test('should return task by id', async () => {
        const taskId = '6891abc12345678901234567';

        const task = {
            _id: taskId,
            title: 'Build Express API',
        };

        taskRepository.findTaskById.mockResolvedValue(task);

        const result = await taskService.getTaskById(taskId);

        expect(taskRepository.findTaskById).toHaveBeenCalledWith(taskId);
        expect(result).toEqual(task);
    });

    test('should throw error when task is not found', async () => {
        const taskId = '6891abc12345678901234568';

        taskRepository.findTaskById.mockResolvedValue(null);

        await expect(
            taskService.getTaskById(taskId)
        ).rejects.toMatchObject({
            statusCode: 404,
            errorCode: 'TASK_NOT_FOUND',
            message: 'Task not found',
        });
    });

    test('should update a task', async () => {
        const taskId = '6891abc12345678901234567';

        const taskData = {
            status: 'COMPLETED',
        };

        const updatedTask = {
            _id: taskId,
            title: 'Build Express API',
            status: 'COMPLETED',
        };

        taskRepository.updateTask.mockResolvedValue(updatedTask);

        const result = await taskService.updateTask(taskId, taskData);

        expect(taskRepository.updateTask).toHaveBeenCalledWith(
            taskId,
            taskData
        );

        expect(result).toEqual(updatedTask);
    });

    test('should delete a task', async () => {
        const taskId = '6891abc12345678901234567';

        const deletedTask = {
            _id: taskId,
            title: 'Build Express API',
        };

        taskRepository.deleteTask.mockResolvedValue(deletedTask);

        const result = await taskService.deleteTask(taskId);

        expect(taskRepository.deleteTask).toHaveBeenCalledWith(taskId);
        expect(result).toEqual(deletedTask);
    });

    test('should return tasks with pagination', async () => {
        const query = {
            status: 'PENDING',
            page: 1,
            limit: 10,
        };

        const repositoryResult = {
            tasks: [
                {
                    _id: '6891abc12345678901234567',
                    title: 'Build Express API',
                    status: 'PENDING',
                },
            ],
            total: 1,
            page: 1,
            limit: 10,
            totalPages: 1,
        };

        taskRepository.findTasks.mockResolvedValue(repositoryResult);

        const result = await taskService.getTasks(query);

        expect(taskRepository.findTasks).toHaveBeenCalledWith(query);
        expect(result).toEqual(repositoryResult);
    });

    test('should throw error when updating a task that does not exist', async () => {
        const taskId = '6891abc12345678901234568';

        taskRepository.updateTask.mockResolvedValue(null);

        await expect(
            taskService.updateTask(taskId, {
                status: 'COMPLETED',
            })
        ).rejects.toMatchObject({
            statusCode: 404,
            errorCode: 'TASK_NOT_FOUND',
            message: 'Task not found',
        });
    });

    test('should throw error when deleting a task that does not exist', async () => {
        const taskId = '6891abc12345678901234568';

        taskRepository.deleteTask.mockResolvedValue(null);

        await expect(
            taskService.deleteTask(taskId)
        ).rejects.toMatchObject({
            statusCode: 404,
            errorCode: 'TASK_NOT_FOUND',
            message: 'Task not found',
        });
    });

});