import axios from 'axios';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_API_KEY = process.env.GROQ_API_KEY;

export const getAIResponse = async (userMessage, taskContext) => {
  try {
    console.log('AI Service - GROQ_API_KEY:', GROQ_API_KEY ? 'Present' : 'Missing');
    if (!GROQ_API_KEY) {
      console.log('AI Service - No API key found');
      return "I'm sorry, the AI service is not configured yet. Please contact your administrator.";
    }

    const systemPrompt = `You are a helpful task management assistant named Panda. You help users manage their tasks, understand their workload, and provide insights about their productivity. 

User's current context:
- Total tasks: ${taskContext.totalTasks || 0}
- Completed tasks: ${taskContext.completedTasks || 0}
- In progress tasks: ${taskContext.inProgressTasks || 0}
- Todo tasks: ${taskContext.todoTasks || 0}
- Team members: ${taskContext.teamMembers || 0}
- Recent tasks: ${JSON.stringify(taskContext.recentTasks || [])}
- Team info: ${JSON.stringify(taskContext.teamInfo || [])}

Be helpful, friendly, and provide actionable advice. Use emojis occasionally to make responses more engaging. Keep responses concise but informative.`;

    const response = await axios.post(GROQ_API_URL, {
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: userMessage
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
      stream: false
    }, {
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Service Error:', error.response?.data || error.message);
    
    // Fallback responses based on keywords
    return getFallbackResponse(userMessage, taskContext);
  }
};

const getFallbackResponse = (userMessage, taskContext) => {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('task') || lowerMessage.includes('todo')) {
    return `I can see you have ${taskContext.totalTasks || 0} tasks in total. You have ${taskContext.todoTasks || 0} tasks to do, ${taskContext.inProgressTasks || 0} in progress, and ${taskContext.completedTasks || 0} completed. Would you like me to help you prioritize them? 📋`;
  }
  
  if (lowerMessage.includes('team') || lowerMessage.includes('member')) {
    return `You have ${taskContext.teamMembers || 0} team members. I can help you understand team workload and collaboration opportunities. 👥`;
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
    return `I can help you with:\n• Viewing your tasks and progress\n• Understanding your workload\n• Team collaboration insights\n• Productivity tips\n\nJust ask me anything about your tasks! 🐼`;
  }
  
  if (lowerMessage.includes('progress') || lowerMessage.includes('stats')) {
    return `Here's your current progress:\n• ${taskContext.completedTasks || 0} tasks completed ✅\n• ${taskContext.inProgressTasks || 0} tasks in progress 🔄\n• ${taskContext.todoTasks || 0} tasks to do 📝\n\nYou're doing great! Keep it up! 🎉`;
  }
  
  return `I'm here to help you with your tasks! You have ${taskContext.totalTasks || 0} tasks in your system. Ask me about your progress, team, or any task-related questions! 🐼`;
};
