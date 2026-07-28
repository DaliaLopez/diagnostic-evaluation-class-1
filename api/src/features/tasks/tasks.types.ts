export interface Task {
    id: string;
    title: string;
    completed: boolean;
    created_at: string;
}

export interface CreateTaskDTO {
    title: string;
    completed: boolean;
    created_at: string;
}

export interface UpdateTaskStatusDTO {
    id: string;
    completed: boolean;
}
