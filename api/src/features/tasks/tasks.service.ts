import Boom from "@hapi/boom";
import { pool } from "../../config/database";
import { CreateTaskDTO, Task, UpdateTaskStatusDTO } from "./tasks.types";

export const getTasksService = async (): Promise<Task[]> => {
    const dbRequest = await pool.query(`SELECT * FROM tasks`);
    return dbRequest.rows
};

export const createTaskService = async (data: CreateTaskDTO): Promise<Task> => {
    const { title, completed, created_at } = data;

    const dbRequest = await pool.query(
        `INSERT INTO tasks (title, completed, created_at)
        VALUES ($1, $2, $3)
        RETURNING *`,
        [title, completed, created_at]
    );
    return dbRequest.rows[0];
};

export const updateTaskStatusService = async (data: UpdateTaskStatusDTO): Promise<Task> => {
    const { id, completed } = data;
    const dbRequest = await pool.query(
        `UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *`,
        [completed, id]
    );
    return dbRequest.rows[0];
}
