import React, { useState } from 'react';

const TodoItem = ({ todo, onToggleComplete, onUpdateTodo, onDeleteTodo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        title: todo?.title || '',
        description: todo?.description || ''
    });

    // If todo is undefined or null, don't render
    if (!todo) {
        return null;
    }

    const handleToggle = () => {
        if (todo?.id) {
            onToggleComplete(todo.id, todo.completed);
        }
    };

    const handleDelete = () => {
        if (todo?.id && window.confirm('Are you sure you want to delete this todo?')) {
            onDeleteTodo(todo.id);
        }
    };

    const handleEditClick = () => {
        setIsEditing(true);
        setEditForm({
            title: todo.title || '',
            description: todo.description || ''
        });
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditForm({
            title: todo.title || '',
            description: todo.description || ''
        });
    };

    const handleSubmitEdit = (e) => {
        e.preventDefault();
        if (todo?.id && editForm.title.trim()) {
            onUpdateTodo(todo.id, {
                ...todo,
                title: editForm.title.trim(),
                description: editForm.description.trim() || null
            });
            setIsEditing(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (e) {
            return '';
        }
    };

    if (isEditing) {
        return (
            <div className="todo-item editing">
                <form onSubmit={handleSubmitEdit} className="edit-form">
                    <input
                        type="text"
                        name="title"
                        value={editForm.title}
                        onChange={handleInputChange}
                        placeholder="Todo title"
                        required
                        autoFocus
                    />
                    <textarea
                        name="description"
                        value={editForm.description}
                        onChange={handleInputChange}
                        placeholder="Description (optional)"
                        rows="3"
                    />
                    <div className="edit-actions">
                        <button type="submit" className="save-btn">Save</button>
                        <button type="button" onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-content">
                <div className="todo-header">
                    <input
                        type="checkbox"
                        checked={todo.completed || false}
                        onChange={handleToggle}
                        className="todo-checkbox"
                    />
                    <h3 className="todo-title">{todo.title || 'Untitled'}</h3>
                    <div className="todo-actions">
                        <button onClick={handleEditClick} className="edit-btn" title="Edit">
                            ✏️
                        </button>
                        <button onClick={handleDelete} className="delete-btn" title="Delete">
                            🗑️
                        </button>
                    </div>
                </div>
                
                {todo.description && (
                    <p className="todo-description">{todo.description}</p>
                )}
                
                {todo.createdAt && (
                    <div className="todo-metadata">
                        <span className="created-at">
                            Created: {formatDate(todo.createdAt)}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

// Default props for TodoItem
TodoItem.defaultProps = {
    todo: {
        id: null,
        title: '',
        description: '',
        completed: false,
        createdAt: null
    },
    onToggleComplete: () => {},
    onUpdateTodo: () => {},
    onDeleteTodo: () => {}
};

export default TodoItem;