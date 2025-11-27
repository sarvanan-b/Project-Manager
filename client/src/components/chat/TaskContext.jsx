import React from 'react';
import { FaTasks, FaCheckCircle, FaClock, FaUsers } from 'react-icons/fa';

const TaskContext = ({ context }) => {
  if (!context) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg mb-3 border border-blue-200">
      <div className="flex items-center space-x-2 mb-2">
        <FaTasks className="text-blue-500" />
        <h4 className="font-semibold text-blue-800 text-sm">Your Current Context</h4>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center space-x-1">
          <FaCheckCircle className="text-green-500" />
          <span className="text-gray-700">{context.completedTasks || 0} completed</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <FaClock className="text-yellow-500" />
          <span className="text-gray-700">{context.inProgressTasks || 0} in progress</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <FaTasks className="text-blue-500" />
          <span className="text-gray-700">{context.todoTasks || 0} to do</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <FaUsers className="text-purple-500" />
          <span className="text-gray-700">{context.teamMembers || 0} team members</span>
        </div>
      </div>
    </div>
  );
};

export default TaskContext;

