import React, { useState } from 'react';
import { FaRobot, FaTimes, FaMinus } from 'react-icons/fa';
import { IoChatbubble } from 'react-icons/io5';
import ChatWindow from './ChatWindow';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
    setHasNewMessage(false);
  };

  const minimizeChat = () => {
    setIsMinimized(true);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Panda Icon */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          {/* Notification Badge */}
          {hasNewMessage && (
            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
              1
            </div>
          )}
          
          {/* Panda Chat Button */}
          <button
            onClick={toggleChat}
            className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group"
          >
            {/* Cute Panda Face */}
            <div className="relative">
              {/* Panda Ears */}
              <div className="absolute -top-3 -left-2 w-3 h-3 bg-black rounded-full"></div>
              <div className="absolute -top-3 -right-2 w-3 h-3 bg-black rounded-full"></div>
              
              {/* Panda Face */}
              <div className="w-8 h-8 bg-white rounded-full relative">
                {/* Eyes */}
                <div className="absolute top-2 left-1.5 w-2 h-2 bg-black rounded-full"></div>
                <div className="absolute top-2 right-1.5 w-2 h-2 bg-black rounded-full"></div>
                
                {/* Nose */}
                <div className="absolute top-3.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-black rounded-full"></div>
                
                {/* Mouth */}
                <div className="absolute top-4.5 left-1/2 transform -translate-x-1/2 w-2 h-1 border-b-2 border-black rounded-full"></div>
              </div>
            </div>
            
            {/* Chat Icon Overlay */}
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <IoChatbubble className="text-white text-xs" />
            </div>
          </button>
        </div>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <ChatWindow 
          onClose={toggleChat}
          onMinimize={minimizeChat}
          onNewMessage={() => setHasNewMessage(true)}
        />
      )}

      {/* Minimized State */}
      {isMinimized && (
        <div className="fixed bottom-6 right-24 z-40">
          <button
            onClick={toggleChat}
            className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
          >
            <div className="relative">
              {/* Mini Panda Face */}
              <div className="w-6 h-6 bg-white rounded-full relative">
                <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-black rounded-full"></div>
                <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-black rounded-full"></div>
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-0.5 h-0.5 bg-black rounded-full"></div>
              </div>
            </div>
          </button>
        </div>
      )}
    </>
  );
};

export default ChatBot;

