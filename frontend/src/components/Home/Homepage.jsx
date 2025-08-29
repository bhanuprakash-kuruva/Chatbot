
import React, { useEffect, useRef } from 'react';
import bot from './dalle-bot.webp';

const Homepage = () => {
  const chatEndRef = useRef(null);

  const chatMessages = [
    { sender: "Bot", message: "Hello! How can I assist you today?", color: "text-blue-600" },
    { sender: "You", message: "I need help with my account.", color: "text-green-600" },
    { sender: "Bot", message: "Sure! Can you please provide your email address?", color: "text-blue-600" },
    { sender: "You", message: "It's user@example.com.", color: "text-green-600" },
    { sender: "Bot", message: "Thank you! I have sent you a verification link to your email.", color: "text-blue-600" },
    { sender: "You", message: "What if I don't receive the email?", color: "text-green-600" },
    { sender: "Bot", message: "Please check your spam folder. If you still don’t see it, I can resend it.", color: "text-blue-600" },
    { sender: "You", message: "Yes, please resend it.", color: "text-green-600" },
    { sender: "Bot", message: "Resending the verification email now. Check your inbox shortly!", color: "text-blue-600" },
    { sender: "You", message: "Thank you for your help!", color: "text-green-600" },
    { sender: "Bot", message: "You’re welcome! If you need anything else, just ask.", color: "text-blue-600" },
  ];

  const buttonLabels = ["Help", "Contact Us", "Settings", "Feedback"];

  // Scroll to the bottom of the chat messages
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  return (
    <div 
      className="flex flex-col min-h-screen bg-gradient-to-r from-blue-500 to-purple-600"
      style={{ backgroundImage: `url(${bot})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <header className="p-6 text-white text-center">
        <h1 className="text-5xl font-bold">ChatBot Application</h1>
        <p className="mt-2 text-xl">Your friendly assistant for all your queries!</p>
      </header>

      <main className="flex-grow flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl w-full transition-transform transform hover:scale-105">
          <h2 className="text-3xl font-semibold mb-4 text-center">Chat History</h2>
          <div className="border rounded-lg h-80 overflow-y-auto mb-4 p-4 flex flex-col-reverse"> {/* Flex column reverse for bottom-to-top */}
            {chatMessages.map((chat, index) => (
              <div key={index} className={`mb-3 ${chat.color} transition-transform transform hover:scale-105`}>
                <strong>{chat.sender}:</strong> {chat.message}
              </div>
            ))}
            <div ref={chatEndRef} /> {/* Reference for auto-scrolling */}
          </div>
          <p className="text-gray-500 text-center">
            <small>This is a simulated chat history for demonstration purposes.</small>
          </p>

          {/* Buttons Section */}
          <div className="flex justify-center space-x-2 mt-4">
            {buttonLabels.map((label, index) => (
              <button key={index} className="bg-blue-500 text-white rounded-lg px-4 py-2 transition-transform transform hover:scale-105">
                {label}
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="p-4 text-center text-white">
        <p>&copy; 2024 ChatBot Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Homepage;
