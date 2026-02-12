import React, { useState, useEffect, useCallback } from 'react';
import { todoService } from './services/api';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
    const [todos, setTodos] = useState([]);
    const [filteredTodos, setFilteredTodos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');
    const [searchKeyword, setSearchKeyword] = useState('');

    const fetchTodos = useCallback(async () => {
        setLoading(true);
        try {
            let response;
            if (searchKeyword.trim()) {
                response = await todoService.searchTodos(searchKeyword);
            } else {
                const completed = filter === 'all' ? undefined : filter === 'completed';
                response = await todoService.getAllTodos(completed);
            }
            
            // Ensure we always have an array
            const todosData = Array.isArray(response.data) ? response.data : [];
            setTodos(todosData);
            setFilteredTodos(todosData);
            setError(null);
        } catch (err) {
            console.error('Error fetching todos:', err);
            setError('Failed to fetch todos. Please try again.');
            setTodos([]);
            setFilteredTodos([]);
        } finally {
            setLoading(false);
        }
    }, [filter, searchKeyword]);

    useEffect(() => {
        fetchTodos();
    }, [fetchTodos]);

    const handleAddTodo = async (todoData) => {
        try {
            const response = await todoService.createTodo(todoData);
            if (response.data) {
                setTodos(prevTodos => Array.isArray(prevTodos) ? [...prevTodos, response.data] : [response.data]);
                setFilteredTodos(prevTodos => Array.isArray(prevTodos) ? [...prevTodos, response.data] : [response.data]);
                setError(null);
            }
        } catch (err) {
            console.error('Error adding todo:', err);
            setError('Failed to add todo. Please try again.');
        }
    };

    const handleUpdateTodo = async (id, updatedData) => {
        try {
            const response = await todoService.updateTodo(id, updatedData);
            if (response.data) {
                setTodos(prevTodos => 
                    Array.isArray(prevTodos) 
                        ? prevTodos.map(todo => todo && todo.id === id ? response.data : todo)
                        : []
                );
                setFilteredTodos(prevTodos => 
                    Array.isArray(prevTodos)
                        ? prevTodos.map(todo => todo && todo.id === id ? response.data : todo)
                        : []
                );
                setError(null);
            }
        } catch (err) {
            console.error('Error updating todo:', err);
            setError('Failed to update todo. Please try again.');
        }
    };

    const handleDeleteTodo = async (id) => {
        try {
            await todoService.deleteTodo(id);
            setTodos(prevTodos => 
                Array.isArray(prevTodos) 
                    ? prevTodos.filter(todo => todo && todo.id !== id)
                    : []
            );
            setFilteredTodos(prevTodos => 
                Array.isArray(prevTodos)
                    ? prevTodos.filter(todo => todo && todo.id !== id)
                    : []
            );
            setError(null);
        } catch (err) {
            console.error('Error deleting todo:', err);
            setError('Failed to delete todo. Please try again.');
        }
    };

    const handleToggleComplete = async (id, currentStatus) => {
        const todo = Array.isArray(todos) ? todos.find(t => t && t.id === id) : null;
        if (todo) {
            await handleUpdateTodo(id, {
                ...todo,
                completed: !currentStatus
            });
        }
    };

    const handleSearch = (keyword) => {
        setSearchKeyword(keyword);
    };

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setSearchKeyword('');
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>📝 Todo List</h1>
                <p>Organize your tasks efficiently</p>
            </header>

            <main className="app-main">
                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={() => setError(null)}>×</button>
                    </div>
                )}

                <div className="controls-section">
                    <TodoForm onSubmit={handleAddTodo} />
                    
                    <div className="filter-section">
                        <SearchBar onSearch={handleSearch} />
                        
                        <div className="filter-buttons">
                            <button 
                                className={filter === 'all' ? 'active' : ''}
                                onClick={() => handleFilterChange('all')}
                            >
                                All
                            </button>
                            <button 
                                className={filter === 'active' ? 'active' : ''}
                                onClick={() => handleFilterChange('active')}
                            >
                                Active
                            </button>
                            <button 
                                className={filter === 'completed' ? 'active' : ''}
                                onClick={() => handleFilterChange('completed')}
                            >
                                Completed
                            </button>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-spinner">Loading...</div>
                ) : (
                    <TodoList
                        todos={filteredTodos}
                        onToggleComplete={handleToggleComplete}
                        onUpdateTodo={handleUpdateTodo}
                        onDeleteTodo={handleDeleteTodo}
                    />
                )}
            </main>
        </div>
    );
}

export default App;