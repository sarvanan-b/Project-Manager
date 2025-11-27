import React from 'react';
import { FaRobot } from 'react-icons/fa';

const MessageBubble = ({ message }) => {
  const isBot = message.type === 'bot';
  
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-3`}>
      <div className={`flex items-start space-x-2 max-w-xs ${isBot ? 'flex-row' : 'flex-row-reverse space-x-reverse'}`}>
        {/* Avatar */}
        {isBot && (
          <div className="flex-shrink-0">
            <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
              <div className="relative">
                {/* Mini Panda Face */}
                <div className="w-4 h-4 bg-white rounded-full relative">
                  {/* Eyes */}
                  <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-black rounded-full"></div>
                  <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-black rounded-full"></div>
                  {/* Nose */}
                  <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-0.5 h-0.5 bg-black rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* User Avatar */}
        {!isBot && (
          <div className="flex-shrink-0">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-semibold">U</span>
            </div>
          </div>
        )}
        
        {/* Message Content */}
        <div className={`px-3 py-2 rounded-2xl ${
          isBot 
            ? 'bg-white border border-gray-200 text-gray-800' 
            : 'bg-gradient-to-r from-pink-400 to-purple-500 text-white'
        }`}>
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          <p className={`text-xs mt-1 ${
            isBot ? 'text-gray-500' : 'text-pink-100'
          }`}>
            {message.timestamp.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;

