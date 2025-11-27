import React from 'react';
import { FaTasks, FaUsers, FaChartBar, FaPlus, FaClock } from 'react-icons/fa';

const QuickActions = ({ onActionClick }) => {
  const actions = [
    {
      id: 'tasks',
      label: 'My Tasks',
      icon: <FaTasks className="text-blue-500" />,
      message: 'Show me my current tasks'
    },
    {
      id: 'team',
      label: 'Team',
      icon: <FaUsers className="text-green-500" />,
      message: 'Tell me about my team members'
    },
    {
      id: 'stats',
      label: 'Progress',
      icon: <FaChartBar className="text-purple-500" />,
      message: 'How am I doing with my tasks?'
    },
    {
      id: 'overdue',
      label: 'Overdue',
      icon: <FaClock className="text-red-500" />,
      message: 'Show me my overdue tasks'
    },
    {
      id: 'help',
      label: 'Help',
      icon: <FaPlus className="text-orange-500" />,
      message: 'What can you help me with?'
    }
  ];

  return (
    <div className="p-3 bg-gray-50">
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onActionClick(action.message)}
            className="flex items-center space-x-2 p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 text-left"
          >
            {action.icon}
            <span className="text-xs font-medium text-gray-700">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
