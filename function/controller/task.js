
const agent = require("../service/ai")
const pool = require("../config/db");

exports.prompt = async (req, res) => {
    try {
        const { prompt } = req.body || {};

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
            message: error.message
        });
    }
};