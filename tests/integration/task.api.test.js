import request from 'supertest';
import mongoose from 'mongoose';

import app from '../../src/app.js';
import connectDatabase from '../../src/config/database.js';
import Task from '../../src/models/task.model.js';

describe('Task API Integration Tests', () => {
    beforeAll(async () => {
        await connectDatabase();
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    beforeEach(async () => {
        await Task.deleteMany({});
    });

    test('POST /api/v1/tasks should create a task', async () => {
        const response = await request(app)
            .post('/api/v1/tasks')
            .send({
                title: 'Build Express API',
                description: 'Create REST APIs using Express.js',
                status: 'IN_PROGRESS',
                priority: 'HIGH',
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.data.title).toBe('Build Express API');
        expect(response.body.data.status).toBe('IN_PROGRESS');
    });

    test('GET /api/v1/tasks should return tasks', async () => {
        await Task.create({
            title: 'Test Express API',
            status: 'PENDING',
            priority: 'MEDIUM',
        });

        const response = await request(app)
            .get('/api/v1/tasks');

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.tasks).toHaveLength(1);
        expect(response.body.data.pagination.total).toBe(1);
    });

    test('POST /api/v1/tasks should return 400 for invalid request', async () => {
        const response = await request(app)
            .post('/api/v1/tasks')
            .send({
                priority: 'INVALID',
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    test('GET /api/v1/tasks/:id should return 404 when task does not exist', async () => {
        const response = await request(app)
            .get('/api/v1/tasks/6891abc12345678901234568');

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.error.code).toBe('TASK_NOT_FOUND');
    });

    test('GET unknown route should return 404', async () => {
        const response = await request(app)
            .get('/api/v1/unknown');

        expect(response.statusCode).toBe(404);
        expect(response.body.error.code).toBe('ROUTE_NOT_FOUND');
    });

    test('GET /api/v1/tasks/:id should return a task', async () => {
        const task = await Task.create({
            title: 'Build Express API',
            status: 'PENDING',
            priority: 'HIGH',
        });

        const response = await request(app)
            .get(`/api/v1/tasks/${task._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.title).toBe('Build Express API');
    });

    test('PUT /api/v1/tasks/:id should update a task', async () => {
        const task = await Task.create({
            title: 'Old Task',
            status: 'PENDING',
            priority: 'LOW',
        });

        const response = await request(app)
            .put(`/api/v1/tasks/${task._id}`)
            .send({
                title: 'Updated Task',
                description: 'Updated using PUT',
                status: 'IN_PROGRESS',
                priority: 'HIGH',
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.title).toBe('Updated Task');
        expect(response.body.data.priority).toBe('HIGH');
    });

    test('PATCH /api/v1/tasks/:id should partially update a task', async () => {
        const task = await Task.create({
            title: 'Patch Task',
            status: 'PENDING',
            priority: 'MEDIUM',
        });

        const response = await request(app)
            .patch(`/api/v1/tasks/${task._id}`)
            .send({
                status: 'COMPLETED',
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.data.status).toBe('COMPLETED');
        expect(response.body.data.title).toBe('Patch Task');
    });

    test('DELETE /api/v1/tasks/:id should delete a task', async () => {
        const task = await Task.create({
            title: 'Delete Task',
            status: 'PENDING',
            priority: 'LOW',
        });

        const response = await request(app)
            .delete(`/api/v1/tasks/${task._id}`);

        expect(response.statusCode).toBe(204);

        const deletedTask = await Task.findById(task._id);

        expect(deletedTask).toBeNull();
    });

    test('GET /api/v1/tasks should search tasks', async () => {
        await Task.create([
            {
                title: 'Build Express API',
                status: 'PENDING',
                priority: 'HIGH',
            },
            {
                title: 'Configure MongoDB',
                status: 'COMPLETED',
                priority: 'MEDIUM',
            },
        ]);

        const response = await request(app)
            .get('/api/v1/tasks?search=Express');

        expect(response.statusCode).toBe(200);
        expect(response.body.data.tasks).toHaveLength(1);
        expect(response.body.data.tasks[0].title).toBe('Build Express API');
    });

    test('GET /api/v1/tasks should filter tasks', async () => {
        await Task.create([
            {
                title: 'Task One',
                status: 'PENDING',
                priority: 'HIGH',
            },
            {
                title: 'Task Two',
                status: 'COMPLETED',
                priority: 'LOW',
            },
        ]);

        const response = await request(app)
            .get('/api/v1/tasks?status=PENDING&priority=HIGH');

        expect(response.statusCode).toBe(200);
        expect(response.body.data.tasks).toHaveLength(1);
        expect(response.body.data.tasks[0].title).toBe('Task One');
    });

    test('GET /api/v1/tasks should sort tasks', async () => {
        await Task.create([
            {
                title: 'Zulu Task',
                status: 'PENDING',
                priority: 'LOW',
            },
            {
                title: 'Alpha Task',
                status: 'PENDING',
                priority: 'LOW',
            },
        ]);

        const response = await request(app)
            .get('/api/v1/tasks?sortBy=title&sortOrder=asc');

        expect(response.statusCode).toBe(200);
        expect(response.body.data.tasks[0].title).toBe('Alpha Task');
        expect(response.body.data.tasks[1].title).toBe('Zulu Task');
    });

    test('GET /api/v1/tasks should paginate tasks', async () => {
        await Task.create([
            { title: 'Task 1', priority: 'LOW' },
            { title: 'Task 2', priority: 'LOW' },
            { title: 'Task 3', priority: 'LOW' },
            { title: 'Task 4', priority: 'LOW' },
            { title: 'Task 5', priority: 'LOW' },
        ]);

        const response = await request(app)
            .get('/api/v1/tasks?page=1&limit=2');

        expect(response.statusCode).toBe(200);

        expect(response.body.data.tasks).toHaveLength(2);

        expect(response.body.data.pagination).toMatchObject({
            page: 1,
            limit: 2,
            total: 5,
            totalPages: 3,
        });
    });
});