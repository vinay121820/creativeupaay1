import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import { Task, TaskStatus } from '../types';
import TaskCard from './TaskCard';

interface TaskColumnProps {
  status: TaskStatus;
  tasks: Task[];
  title: string;
  color: string;
  count: number;
}

const TaskColumn: React.FC<TaskColumnProps> = ({ 
  status, 
  tasks, 
  title, 
  color, 
  count 
}) => {
  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'todo':
        return (
          <div className="w-2 h-2 rounded-full bg-gray-400"></div>
        );
      case 'inProgress':
        return (
          <div className="w-2 h-2 rounded-full bg-orange-500"></div>
        );
      case 'done':
        return (
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 bg-gray-100 rounded-xl p-6 min-h-96">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {getStatusIcon(status)}
          <h2 className="font-semibold text-text text-lg">{title}</h2>
          <span className="bg-gray-300 text-gray-600 text-sm font-medium px-2 py-1 rounded-lg">
            {count}
          </span>
        </div>
      </div>

      {/* Droppable Area */}
      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-64 transition-colors ${
              snapshot.isDraggingOver ? 'bg-gray-200' : ''
            }`}
          >
            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <p className="text-gray-400 text-sm">No tasks yet</p>
                <p className="text-gray-300 text-xs">Drag tasks here or create new ones</p>
              </div>
            ) : (
              tasks.map((task, index) => (
                <TaskCard key={task.id} task={task} index={index} />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default TaskColumn;
