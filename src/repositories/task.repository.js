import Task from '../models/task.model.js';

const createTask = async (taskData) => {
    return Task.create(taskData);
};

const findTaskById = async (id) => {
    return Task.findById(id);
};

const findTasks = async ({
    search,
    status,
    priority,
    page = 1,
    limit = 10,
    sortBy = 'createdAt',
    sortOrder = 'desc',
}) => {
    const filter = {};

    if (search) {
        filter.$or = [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
        ];
    }

    if (status) {
        filter.status = status;
    }

    if (priority) {
        filter.priority = priority;
    }

    const skip = (page - 1) * limit;

    const sort = {
        [sortBy]: sortOrder === 'asc' ? 1 : -1,
    };

    const [tasks, total] = await Promise.all([
        Task.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean(),

        Task.countDocuments(filter),
    ]);

    return {
        tasks,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
};

const updateTask = async (id, taskData) => {
    return Task.findByIdAndUpdate(id, taskData, {
        returnDocument: 'after',
        runValidators: true,
    });
};

const deleteTask = async (id) => {
    return Task.findByIdAndDelete(id);
};

export {
    createTask,
    findTaskById,
    findTasks,
    updateTask,
    deleteTask,
};