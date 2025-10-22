// src/pages/Dashboard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenIcon, DocumentTextIcon, PencilSquareIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';

const DashboardCard = ({ to, icon: Icon, title, description }) => (
  <Link 
    to={to}
    className="group relative block p-8 bg-white border border-gray-200 rounded-xl transform hover:-translate-y-1 transition-all duration-300 hover:shadow-glow hover:border-indigo-500 animate-fade-in-up"
  >
    <div className="flex items-center">
      <Icon className="h-8 w-8 text-indigo-500 group-hover:text-indigo-600 transition-colors" />
      <h3 className="ml-4 text-xl font-semibold text-gray-800">{title}</h3>
    </div>
    <p className="mt-4 text-gray-600">{description}</p>
  </Link>
);

const Dashboard = () => {
  const features = [
    { to: "/notes", icon: BookOpenIcon, title: "View Notes", description: "Access a library of shared notes from various subjects." },
    { to: "/notes/upload", icon: ArrowUpTrayIcon, title: "Upload Notes", description: "Contribute your study materials to help the community." },
    { to: "/pyq", icon: DocumentTextIcon, title: "View PYQs", description: "Practice with a collection of previous year questions." },
    { to: "/pyq/upload", icon: PencilSquareIcon, title: "Upload PYQs", description: "Share past exam papers to expand our question bank." },
    // { to: "/chat", icon: ChatBubbleLeftRightIcon, title: "Community Chat", description: "Join the discussion, ask questions, and collaborate." }
  ];

  return (
    <div>
      <div className="text-center mb-12 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Welcome to <span className="text-blue-600">CollegeHub</span>
        </h1>

        <p className="mt-4 text-lg text-gray-600">Your central place for notes, PYQs, and collaboration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <DashboardCard key={index} {...feature} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;