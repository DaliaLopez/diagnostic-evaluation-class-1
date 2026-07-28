import { Request, Response } from "express";
import { createTaskService, getTasksService, updateTaskStatusService } from './tasks.service';
import Boom from "@hapi/boom";

export const getTasksController = async (req: Request, res: Response) => {
    const stores = await getTasksService();
    return res.json(tasks);
}


export const createTaskController = async (req: Request, res: Response) => {
    const { title, completed, created_at } = req.body;
    const store = await createTaskService({ title, completed, created_at })
    if (!title || !completed || !created_at) {
        throw Boom.badRequest("title, status and date are required");
    }
    return res.json(tasks);
}

export const updateTaskStatusController = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { completed } = req.body;

    if (completed === undefined) {
        throw Boom.badRequest('status field is required');
    }

    const updateTask = await updateTaskStatusService({ id: String(id), completed });
    return res.json(updateTask);
};
