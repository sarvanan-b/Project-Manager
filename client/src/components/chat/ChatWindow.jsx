import React, { useState, useRef, useEffect } from 'react';
import { FaTimes, FaMinus, FaPaperPlane, FaRobot } from 'react-icons/fa';
import { IoChatbubble } from 'react-icons/io5';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import QuickActions from './QuickActions';
import TaskContext from './TaskContext';
import { useSendMessageMutation, useGetUserContextQuery } from '../../redux/slices/api/chatApiSlice';

const ChatWindow = ({ onClose, onMinimize, onNewMessage }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hi! I\'m your personal assistant! 🐼 How can I help you with your tasks today?',
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // API hooks
  const [sendMessage, { isLoading }] = useSendMessageMutation();
  const { data: userContext, isLoading: contextLoading } = useGetUserContextQuery();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    const currentMessage = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      const response = await sendMessage(currentMessage).unwrap();
      
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.response,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botResponse]);
      onNewMessage();
      setShowQuickActions(false); // Hide quick actions after getting response
    } catch (error) {
      console.error('Chat error:', error);
      const errorResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Sorry, I\'m having trouble connecting right now. Please try again later! 🐼',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = (message) => {
    setInputMessage(message);
    // Auto-send the quick action message
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };


  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 w-80 h-[28rem] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-400 to-purple-500 p-4 flex items-center justify-between text-white">
        <div className="flex items-center space-x-3">
          {/* Panda Avatar */}
          <div className="relative">
            <div className="w-8 h-8 bg-white rounded-full relative">
              {/* Panda Ears */}
              <div className="absolute -top-2 -left-1 w-2 h-2 bg-black rounded-full"></div>
              <div className="absolute -top-2 -right-1 w-2 h-2 bg-black rounded-full"></div>
              
              {/* Eyes */}
              <div className="absolute top-1.5 left-1 w-1.5 h-1.5 bg-black rounded-full"></div>
              <div className="absolute top-1.5 right-1 w-1.5 h-1.5 bg-black rounded-full"></div>
              
              {/* Nose */}
              <div className="absolute top-2.5 left-1/2 transform -translate-x-1/2 w-0.5 h-0.5 bg-black rounded-full"></div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-sm">Panda Assistant</h3>
            <p className="text-xs opacity-90">Online • Ready to help</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={onMinimize}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
          >
            <FaMinus className="text-xs" />
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
          >
            <FaTimes className="text-xs" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {/* Task Context */}
        {userContext && <TaskContext context={userContext.context} />}
        
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions - Collapsible */}
      <div className="border-t border-gray-200">
        <button
          onClick={() => setShowQuickActions(!showQuickActions)}
          className="w-full p-2 text-left text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center justify-between"
        >
          <span>Quick Actions</span>
          <span className={`transform transition-transform ${showQuickActions ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </button>
        {showQuickActions && <QuickActions onActionClick={handleQuickAction} />}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm disabled:opacity-50"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-full flex items-center justify-center hover:from-pink-500 hover:to-purple-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <FaPaperPlane className="text-xs" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
