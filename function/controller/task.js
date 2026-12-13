
const pool = require("../config/db");


exports.createTask = async (data) => {
    console.log("data",data)
    try {
        const {
            title,
            description,
            priority,
            status,
            assigned_to,
            due_date
        } = data;

        const query = `
            INSERT INTO public.tasks (
                title,
                description,
                priority,
                status,
                assigned_to,
                due_date
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;

        const values = [
            title,
            description ?? null,
            priority,
            status,
            assigned_to ?? null,
            due_date ?? null
        ];
console.log("values",values)
        const result = await pool.query(query, values);

        return {
            success: true,
            message: "Task created successfully",
            data: result.rows[0]
        };

    } catch (error) {
        console.error("Create Task Error:", error);
        throw error;
    }
};



exports.getTasks = async () => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks ORDER BY created_at DESC"
        );

        return {
            success: true,
            count: result.rows.length,
            tasks: result.rows
        };

    } catch (error) {
        throw new Error(error.message);
    }
};


exports.updateTask = async (data) => {
    try {
        console.log("Update Task Data:", data);

        const {
            id,
            title,
            description,
            priority,
            status,
            assigned_to,
            due_date
        } = data;

        // Validate ID
        if (!id) {
            throw new Error("Task ID is required");
        }

        // Validate priority
        if (priority && !["low", "medium", "high"].includes(priority)) {
            throw new Error("Invalid priority");
        }

        // Validate status
        if (status && !["pending", "completed"].includes(status)) {
            throw new Error("Invalid status");
        }

        const query = `
            UPDATE tasks
            SET
                title = COALESCE($1, title),
                description = COALESCE($2, description),
                priority = COALESCE($3, priority),
                status = COALESCE($4, status),
                assigned_to = COALESCE($5, assigned_to),
                due_date = COALESCE($6, due_date)
            WHERE id = $7
            RETURNING *;
        `;

        const values = [
            title?.trim() || null,
            description ?? null,
            priority ?? null,
            status ?? null,
            assigned_to ?? null,
            due_date ?? null,
            id
        ];

        const result = await pool.query(query, values);

        if (result.rows.length === 0) {
            return {
                success: false,
                message: "Task not found"
            };
        }

        return {
            success: true,
            message: "Task updated successfully",
            data: result.rows[0]
        };

    } catch (error) {
        console.error("Update Task Error:", error);
        throw new Error(error.message);
    }
};



exports.deleteTask = async (id) => {
    try {
        // Validate ID
        if (!id) {
            throw new Error("Task ID is required");
        }

        const result = await pool.query(
            `DELETE FROM tasks WHERE id = $1 RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return {
                success: false,
                message: "Task not found"
            };
        }

        return {
            success: true,
            message: "Task deleted successfully",
            data: result.rows[0]
        };

    } catch (error) {
        console.error("Delete Task Error:", error);
        throw new Error(error.message);
    }
};

exports.getTaskById = async (id) => {
    try {
        if (!id) {
            throw new Error("Task ID is required");
        }

        const result = await pool.query(
            `SELECT * FROM tasks WHERE id = $1`,
            [id]
        );

        if (result.rows.length === 0) {
            return {
                success: false,
                message: "Task not found"
            };
        }

        return {
            success: true,
            message: "Task fetched successfully",
            data: result.rows[0]
        };

    } catch (error) {
        console.error("Get Task By ID Error:", error);
        throw new Error(error.message);
    }
};




exports.prompt = async (req, res) => {
    try {
        const { prompt } = req.body || {};
        const agent =require("../service/ai")

console.log("prompt",prompt)
        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                success: false,
                message: "Prompt is required"
            });
        }

        const response = await agent.invoke({
            messages: [
                {
                    role: "user",
                    content: prompt.trim()
                }
            ]
        });
// console.log("response",response)
        const lastMessage =
            response.messages[response.messages.length - 1];

        return res.status(200).json({
            success: true,
            reply: lastMessage.content
        });

    } catch (error) {
        console.error("Agent Error:", error);

        return res.status(500).json({
            success: false,
            message:error.message
        });
    }
};