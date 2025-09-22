import React from 'react';
import { 
  HomeIcon, 
  TaskSquareIcon, 
  MessageIcon, 
  Profile2UserIcon, 
  Setting2Icon,
  AddSquareIcon,
  CategoryIcon
} from './Icons';

interface SidebarProps {}

const Sidebar: React.FC<SidebarProps> = () => {
  const menuItems = [
    { icon: HomeIcon, label: 'Home', active: false },
    { icon: TaskSquareIcon, label: 'Tasks', active: true },
    { icon: MessageIcon, label: 'Messages', active: false },
    { icon: Profile2UserIcon, label: 'Members', active: false },
    { icon: Setting2Icon, label: 'Settings', active: false },
  ];

  const projects = [
    { name: 'Mobile App', color: 'bg-green-500', active: true },
    { name: 'Website Redesign', color: 'bg-orange-500', active: false },
    { name: 'Design System', color: 'bg-purple-500', active: false },
    { name: 'Wireframes', color: 'bg-blue-500', active: false },
  ];

  return (
    <div className="w-80 bg-white h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <CategoryIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-text">Project M.</h1>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-6">
        {/* Share Button */}
        <div className="mb-8">
          <button className="flex items-center space-x-3 w-full p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <div className="w-4 h-4 bg-primary rounded-sm"></div>
            <span className="text-secondary font-medium">Share</span>
          </button>
        </div>

        {/* Menu Items */}
        <nav className="space-y-2 mb-8">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${
                item.active 
                  ? 'bg-primary text-white' 
                  : 'text-secondary hover:bg-gray-100'
              }`}
            >
              <item.icon className={`w-6 h-6 ${item.active ? 'text-white' : 'text-secondary'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* My Projects */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <AddSquareIcon className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-bold text-xs uppercase tracking-wide">my projects</span>
          </div>
          
          <div className="space-y-2">
            {projects.map((project, index) => (
              <button
                key={index}
                className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${
                  project.active 
                    ? 'bg-primary/8 text-primary' 
                    : 'text-text hover:bg-gray-100'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${project.color}`}></div>
                <span className="font-medium">{project.name}</span>
                {project.active && <span className="ml-auto text-secondary">...</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-6 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            <Profile2UserIcon className="w-6 h-6 text-gray-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text">Palak Jain</p>
                <p className="text-xs text-secondary">Rajasthan, India</p>
              </div>
              <button className="p-1">
                <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
