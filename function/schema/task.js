
const { z } = require("zod");

const taskSchema = z.object({
    title: z.string()
        .min(1, "Title is required")
        .max(255, "Title cannot exceed 255 characters"),

    description: z.string().nullable().optional(),

    priority: z.enum(["Low", "Medium", "High"])
        .default("Medium"),

    status: z.enum(["Pending", "In Progress", "Completed"])
        .default("Pending"),

    assigned_to: z.string()
        .max(100, "Assigned to cannot exceed 100 characters")
        .nullable()
        .optional(),

    // Return string instead of JavaScript Date
    due_date: z.iso.date()
        .nullable()
        .optional()
});
const deleteTaskSchema = z.object({
    id: z.number().int().positive().describe("ID of the task to delete")
});


const getTaskByIdSchema = z.object({
    id: z.number()
        .int()
        .positive()
        .describe("ID of the task to fetch")
});

module.exports = {taskSchema,deleteTaskSchema,getTaskByIdSchema};
