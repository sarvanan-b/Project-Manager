import React from 'react';

const TypingIndicator = () => {
  return (
    <div className="flex justify-start mb-3">
      <div className="flex items-start space-x-2">
        {/* Panda Avatar */}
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
        
        {/* Typing Animation */}
        <div className="bg-white border border-gray-200 rounded-2xl px-3 py-2">
          <div className="flex items-center space-x-1">
            <span className="text-gray-500 text-sm">Panda is typing</span>
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;

