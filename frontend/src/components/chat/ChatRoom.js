// src/components/chat/ChatRoom.js
import React from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';

const ChatMessage = ({ user, message, isCurrentUser }) => (
  <div className={`flex items-start gap-2.5 my-4 ${isCurrentUser ? 'justify-end' : ''}`}>
    {!isCurrentUser && (
      <img className="w-8 h-8 rounded-full" src={`https://i.pravatar.cc/150?u=${user}`} alt={`${user} avatar`} />
    )}
    <div className={`flex flex-col w-full max-w-[320px] leading-1.5 p-4 border-gray-200 rounded-xl ${isCurrentUser ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white rounded-bl-none'}`}>
      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        {!isCurrentUser && <span className="text-sm font-semibold text-gray-900">{user}</span>}
      </div>
      <p className="text-sm font-normal py-2">{message}</p>
    </div>
    {isCurrentUser && (
      <img className="w-8 h-8 rounded-full" src="https://i.pravatar.cc/150?u=current" alt="current user avatar" />
    )}
  </div>
);

const ChatRoom = () => {
  return (
    <div className="max-w-4xl mx-auto h-[70vh] flex flex-col bg-white rounded-xl shadow-lg border border-gray-200 animate-fade-in-up">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Community Chat</h2>
      </div>
      <div className="flex-grow p-6 overflow-y-auto">
        {/* Chat Messages */}
        <ChatMessage user="Alice" message="Hey everyone! Does anyone have notes for the final module of DSA?" isCurrentUser={false} />
        <ChatMessage user="You" message="I have some! I can upload them to the notes section." isCurrentUser={true} />
        <ChatMessage user="Bob" message="That would be awesome, thanks!" isCurrentUser={false} />
      </div>
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="ml-4 p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-transform transform hover:scale-105">
            <PaperAirplaneIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;