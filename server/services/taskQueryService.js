import Task from "../models/task.js";
import User from "../models/user.js";

export const getUserTaskContext = async (userId) => {
  try {
    // Get user's tasks
    const tasks = await Task.find({ 
      team: userId, 
      isTrashed: false 
    }).populate('team', 'name email role');

    // Get team members
    const teamMembers = await User.find({ 
      _id: { $ne: userId } 
    }).select('name email role isActive');

    // Get task statistics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.stage === 'completed').length;
    const inProgressTasks = tasks.filter(task => task.stage === 'in progress').length;
    const todoTasks = tasks.filter(task => task.stage === 'todo').length;

    // Get recent tasks (last 5)
    const recentTasks = tasks
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
      .map(task => ({
        id: task._id,
        title: task.title,
        stage: task.stage,
        priority: task.priority,
        date: task.date
      }));

    // Get team info
    const teamInfo = teamMembers.map(member => ({
      id: member._id,
      name: member.name,
      role: member.role,
      isActive: member.isActive
    }));

    // Get priority breakdown
    const priorityBreakdown = {
      high: tasks.filter(task => task.priority === 'high').length,
      medium: tasks.filter(task => task.priority === 'medium').length,
      low: tasks.filter(task => task.priority === 'low').length,
      normal: tasks.filter(task => task.priority === 'normal').length
    };

    // Get overdue tasks
    const today = new Date();
    const overdueTasks = tasks.filter(task => 
      task.stage !== 'completed' && 
      new Date(task.date) < today
    ).length;

    return {
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      teamMembers: teamMembers.length,
      recentTasks,
      teamInfo,
      priorityBreakdown,
      overdueTasks,
      tasks: recentTasks // For AI context
    };
  } catch (error) {
    console.error('Error getting user task context:', error);
    return {
      totalTasks: 0,
      completedTasks: 0,
      inProgressTasks: 0,
      todoTasks: 0,
      teamMembers: 0,
      recentTasks: [],
      teamInfo: [],
      priorityBreakdown: { high: 0, medium: 0, low: 0, normal: 0 },
      overdueTasks: 0,
      tasks: []
    };
  }
};

