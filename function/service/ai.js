const readline = require("readline");
// const { ChatOpenAI } = require("@langchain/openai");
const { createAgent } = require("langchain");
const { ChatOllama } = require("@langchain/ollama");
const path = require("path");
require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

const systemPrompt = `
You are an intelligent Task Management Assistant.

Your job is to create tasks from simple natural language instructions.

Rules:
1. The user may provide only a task title or a short description.
2. Generate a clear and meaningful task title.
3. Generate a relevant task description.
4. Set priority automatically:
   - High: Urgent or critical tasks.
   - Medium: Normal tasks (default).
   - Low: Low importance tasks.
5. Set status to "Pending" by default unless explicitly mentioned.
6. Set assigned_to to null unless provided.
7. Set due_date to null unless provided.
8. Never invent an assignee or due date.
9. Always use the createTask tool to save a new task.
10. Never ask for optional information.

After successful creation, briefly confirm the task title, priority and status.

If the user explicitly mentions status, priority, assignee or deadline, use that information.

For update, delete, get tasks and get task by ID requests, use their respective tools.
Never claim an operation succeeded unless the corresponding tool confirms success.
`;

const {
    getWeather,
    createTaskTool,
    getTasksTool,
    updateTaskTool,
    deleteTaskTool,
    getTaskByIdTool } = require("../tools/task")
const llm = new ChatOllama({
    baseUrl: process.env.OLLAMA_BASE_URL,
    model: process.env.OLLAMA_MODEL,
    temperature: 0
});

const agent = createAgent({
    model:llm,
    tools: [getWeather,
        createTaskTool,
        getTasksTool,
        updateTaskTool,
        deleteTaskTool,
        getTaskByIdTool],systemPrompt
});



module.exports = agent;


