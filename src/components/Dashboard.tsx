import React, { useState } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { updateTaskStatus, addTask } from '../store/taskSlice';
import TaskColumn from './TaskColumn';
import AddTaskModal from './AddTaskModal';

const Dashboard: React.FC = () => {
  const dispatch = useDispatch();
  const { tasks, filter } = useSelector((state: RootState) => state.tasks);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter.search && !task.title.toLowerCase().includes(filter.search.toLowerCase()) && 
        !task.description.toLowerCase().includes(filter.search.toLowerCase())) {
      return false;
    }
    if (filter.priority && task.priority !== filter.priority) {
      return false;
    }
    return true;
  });

  // Group tasks by status
  const todoTasks = filteredTasks.filter(task => task.status === 'todo');
  const inProgressTasks = filteredTasks.filter(task => task.status === 'inProgress');
  const doneTasks = filteredTasks.filter(task => task.status === 'done');

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    dispatch(updateTaskStatus({
      id: draggableId,
      status: destination.droppableId as 'todo' | 'inProgress' | 'done'
    }));
  };

  const handleAddTask = (taskData: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    status: 'todo' | 'inProgress' | 'done';
  }) => {
    dispatch(addTask({
      ...taskData,
      comments: 0,
      files: 0,
      assignees: ['user1'], // Default assignee
    }));
  };

  // const handleSearch = (query: string) => {
  //   dispatch(setFilter({ ...filter, search: query }));
  // };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      <div className="p-6">
        {/* Add Task Button */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-text">Task Management</h1>
          <button
            onClick={() => setIsAddTaskModalOpen(true)}
            className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Add Task</span>
          </button>
        </div>

        {/* Task Columns */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <TaskColumn
              status="todo"
              tasks={todoTasks}
              title="To Do"
              color="gray"
              count={todoTasks.length}
            />
            <TaskColumn
              status="inProgress"
              tasks={inProgressTasks}
              title="On Progress"
              color="orange"
              count={inProgressTasks.length}
            />
            <TaskColumn
              status="done"
              tasks={doneTasks}
              title="Done"
              color="green"
              count={doneTasks.length}
            />
          </div>
        </DragDropContext>
      </div>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
        onAddTask={handleAddTask}
      />
    </div>
  );
};

export default Dashboard;
