import React, { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { store } from './store';
import { loadState, saveState } from './utils/localStorage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import { setFilter } from './store/taskSlice';

// Subscribe to store changes to save to localStorage
store.subscribe(() => {
  saveState(store.getState());
});

const AppContent: React.FC = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Load state from localStorage on app initialization
    const savedState = loadState();
    if (savedState) {
      // You could dispatch actions to restore the saved state here
      // For now, we'll rely on the initial state in the slice
    }
  }, []);

  const handleSearch = (query: string) => {
    dispatch(setFilter({ search: query }));
  };

  const handleFilter = () => {
    // This could open a filter modal or dropdown
    console.log('Filter clicked');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onSearch={handleSearch} onFilter={handleFilter} />
        <Dashboard />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
