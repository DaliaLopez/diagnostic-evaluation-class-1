# Database Schema

The following tables must be created in the DB before running the application.

## Tasks

```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE tasks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NULL,
    completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NULL DEFAULT CURRENT_TIMESTAMP
);
```


## Tasks SQL Queries

### getTasks

```sql
SELECT * FROM tasks;
```

### createTask

```sql
INSERT INTO tasks (id, title, completed, created_at)
VALUES ($1, $2, $3, $4)
RETURNING *;
```

### updateTaskStatus
```sql
UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *;
```
