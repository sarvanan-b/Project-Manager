import { getAIResponse } from "../services/aiService.js";
import { getUserTaskContext } from "../services/taskQueryService.js";

export const processChatMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const { userId } = req.user;

    if (!message || !message.trim()) {
      return res.status(400).json({
        status: false,
        message: "Message is required"
      });
    }

    // Get user's task context
    const taskContext = await getUserTaskContext(userId);

    // Get AI response
    const aiResponse = await getAIResponse(message, taskContext);

    res.status(200).json({
      status: true,
      response: aiResponse,
      context: {
        totalTasks: taskContext.totalTasks,
        completedTasks: taskContext.completedTasks,
        inProgressTasks: taskContext.inProgressTasks,
        todoTasks: taskContext.todoTasks
      }
    });
  } catch (error) {
    console.error('Chat Controller Error:', error);
    res.status(500).json({
      status: false,
      message: "Failed to process chat message",
      response: "I'm sorry, I'm having trouble processing your request right now. Please try again later. 🐼"
    });
  }
};

export const getUserContext = async (req, res) => {
  try {
    const { userId } = req.user;
    const taskContext = await getUserTaskContext(userId);

    res.status(200).json({
      status: true,
      context: taskContext
    });
  } catch (error) {
    console.error('Get User Context Error:', error);
    res.status(500).json({
      status: false,
      message: "Failed to get user context"
    });
  }
};

