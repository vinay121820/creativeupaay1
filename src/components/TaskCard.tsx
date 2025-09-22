import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { Task } from '../types';
import { FolderIcon, MessageIcon2 } from './Icons';

interface TaskCardProps {
  task: Task;
  index: number;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, index }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-600';
      case 'medium':
        return 'bg-yellow-100 text-yellow-600';
      case 'low':
        return 'bg-orange-100 text-orange-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'High';
      case 'medium':
        return 'Medium';
      case 'low':
        return 'Low';
      default:
        return 'Low';
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-xl p-5 mb-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow ${
            snapshot.isDragging ? 'shadow-lg rotate-2' : ''
          }`}
        >
          {/* Task Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-semibold text-text text-lg mb-1">{task.title}</h3>
              <p className="text-sm text-secondary leading-relaxed">{task.description}</p>
            </div>
            <button className="text-secondary hover:text-text ml-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </button>
          </div>

          {/* Task Meta */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 text-xs text-secondary">
                <MessageIcon2 className="w-3 h-3" />
                <span>{task.comments} comments</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-secondary">
                <FolderIcon className="w-3 h-3" />
                <span>{task.files} files</span>
              </div>
            </div>
          </div>

          {/* Assignees and Priority */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              {/* Mock assignee avatars */}
              {task.assignees.slice(0, 3).map((assignee, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-xs text-white font-medium"
                  style={{ marginLeft: idx > 0 ? '-4px' : '0' }}
                >
                  {assignee.slice(-1).toUpperCase()}
                </div>
              ))}
              {task.assignees.length > 3 && (
                <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center text-xs text-gray-600 font-medium ml-1">
                  +{task.assignees.length - 3}
                </div>
              )}
            </div>
            
            <div className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
              {getPriorityText(task.priority)}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
