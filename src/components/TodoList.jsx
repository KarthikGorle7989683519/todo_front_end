import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggleComplete, onUpdateTodo, onDeleteTodo }) => {
    // Safely check if todos is an array and has items
    if (!todos || !Array.isArray(todos) || todos.length === 0) {
        return (
            <div className="empty-state">
                <span className="empty-icon">📋</span>
                <h3>No todos yet</h3>
                <p>Create your first todo to get started!</p>
            </div>
        );
    }

    // Filter out any null or undefined todos
    const validTodos = todos.filter(todo => todo != null);

    if (validTodos.length === 0) {
        return (
            <div className="empty-state">
                <span className="empty-icon">📋</span>
                <h3>No valid todos</h3>
                <p>All todos are invalid or missing</p>
            </div>
        );
    }

    return (
        <div className="todo-list">
            {validTodos.map((todo, index) => (
                <TodoItem
                    key={todo?.id || `temp-${index}`}
                    todo={todo}
                    onToggleComplete={onToggleComplete}
                    onUpdateTodo={onUpdateTodo}
                    onDeleteTodo={onDeleteTodo}
                />
            ))}
        </div>
    );
};

// Default props to prevent undefined errors
TodoList.defaultProps = {
    todos: [],
    onToggleComplete: () => {},
    onUpdateTodo: () => {},
    onDeleteTodo: () => {}
};

export default TodoList;