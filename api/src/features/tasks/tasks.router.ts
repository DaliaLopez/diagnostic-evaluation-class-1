import { Router } from "express";
import { createTaskController, getTasksController, updateTaskStatusController } from "./tasks.controller";

export const router = Router();

router.get('/', getTasksController);
router.post('/', createTaskController);
router.patch('/:id', updateTaskStatusController);
