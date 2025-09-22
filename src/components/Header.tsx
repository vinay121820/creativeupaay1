import React from 'react';
import { SearchIcon, CalendarIcon, FilterIcon, NotificationIcon } from './Icons';

interface HeaderProps {
  onSearch: (query: string) => void;
  onFilter: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onFilter }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Mobile App title */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <h1 className="text-4xl font-medium text-text">Mobile App</h1>
            </div>
          </div>
        </div>

        {/* Right side - Search, filters, and notifications */}
        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative">
            <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2 w-80">
              <SearchIcon className="w-5 h-5 text-secondary mr-3" />
              <input
                type="text"
                placeholder="Search for anything..."
                className="bg-transparent flex-1 text-sm text-secondary placeholder-gray-400 outline-none"
                onChange={(e) => onSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Filter and Date */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={onFilter}
              className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2 hover:bg-gray-200 transition-colors"
            >
              <CalendarIcon className="w-4 h-4 text-secondary" />
              <span className="text-sm text-secondary font-medium">Today</span>
              <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <button className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2 hover:bg-gray-200 transition-colors">
              <FilterIcon className="w-4 h-4 text-secondary" />
              <span className="text-sm text-secondary font-medium">Filter</span>
              <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Notifications and User */}
          <div className="flex items-center space-x-3">
            <button className="relative p-2 text-secondary hover:bg-gray-100 rounded-lg transition-colors">
              <NotificationIcon className="w-5 h-5" />
              <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>
            
            <button className="relative p-2 text-secondary hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            <button className="relative p-2 text-secondary hover:bg-gray-100 rounded-lg transition-colors">
              <CalendarIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
