
const { createAgent, tool } = require("langchain");
const z = require("zod");
const { createTask, getTasks, updateTask, deleteTask, getTaskById } = require("../service/taskService");
const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});
const { taskSchema, deleteTaskSchema, getTaskByIdSchema } = require("../schema/task");

const getWeather = tool(
    (input) => `It's always cloudy in ${input.city}!`,
    {
        name: "get_weather",
        description: "Get the weather for a given city",
        schema: z.object({
            city: z.string().describe("The city to get the weather for"),
        }),
    }
);


const createTaskTool = tool(
    async (input) => {
        try {
            const result = taskSchema.safeParse(input);

            if (!result.success) {
                return JSON.stringify({
                    success: false,
                    errors: result.error.issues
                });
            }

            const taskData = result.data;
            console.log("taskData", taskData)
            const response = await createTask(taskData);

            return JSON.stringify(response);

        } catch (error) {
            return JSON.stringify({
                success: false,
                message: error.message
            });
        }
    },
    {
        name: "create_task",
        description: "Create a new task in PostgreSQL database",
        schema: taskSchema
    }
);

const getTasksTool = tool(
    async () => {
        try {
            const response = await getTasks();
            return JSON.stringify(response);
        } catch (error) {
            return JSON.stringify({
                success: false,
                message: error.message
            });
        }
    },
    {
        name: "get_Tasks",
        description: "Fetch all existing tasks from PostgreSQL database Use this tool when the user wants to see all tasks or asks for the task list.",
        schema: z.object({})
    }
);


const updateTaskTool = tool(
    async (input) => {
        try {
            const result = taskSchema.safeParse(input);

            if (!result.success) {
                return JSON.stringify({
                    success: false,
                    errors: result.error.issues
                });
            }

            const taskData = result.data;

            const response = await updateTask(taskData);

            return JSON.stringify(response);

        } catch (error) {
            return JSON.stringify({
                success: false,
                message: error.message
            });
        }
    },
    {
        name: "update_task",
        description: "update task in PostgreSQL database",
        schema: taskSchema
    }
);


const deleteTaskTool = tool(
    async (input) => {
        try {
            const result = deleteTaskSchema.safeParse(input);

            if (!result.success) {
                return JSON.stringify({
                    success: false,
                    errors: result.error.issues
                });
            }

            const { id } = result.data;

            const response = await deleteTask(id);

            return JSON.stringify(response);

        } catch (error) {
            return JSON.stringify({
                success: false,
                message: error.message
            });
        }
    },
    {
        name: "delete_task",
        description: "Delete an existing task from PostgreSQL database using its task ID",
        schema: deleteTaskSchema
    }
);


const getTaskByIdTool = tool(
    async (input) => {
        try {
            const result = getTaskByIdSchema.safeParse(input);

            if (!result.success) {
                return JSON.stringify({
                    success: false,
                    errors: result.error.issues
                });
            }

            const { id } = result.data;

            const response = await getTaskById(id);

            return JSON.stringify(response);

        } catch (error) {
            return JSON.stringify({
                success: false,
                message: error.message
            });
        }
    },
    {
        name: "get_task_by_id",
        description: "Fetch details of a specific task from PostgreSQL using its ID",
        schema: getTaskByIdSchema
    }
);

module.exports = {
    getWeather,
    createTaskTool,
    getTasksTool,
    updateTaskTool,
    deleteTaskTool,
    getTaskByIdTool
}