import React, { useState } from 'react';

const TodoForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: ''
    });
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.title.trim()) {
            onSubmit({
                title: formData.title.trim(),
                description: formData.description.trim() || null,
                completed: false
            });
            setFormData({ title: '', description: '' });
            setIsExpanded(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFocus = () => {
        setIsExpanded(true);
    };

    const handleCancel = () => {
        setFormData({ title: '', description: '' });
        setIsExpanded(false);
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <div className="form-group">
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    placeholder="What needs to be done?"
                    className="todo-input"
                    required
                />
            </div>
            
            {isExpanded && (
                <>
                    <div className="form-group">
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Add a description (optional)"
                            className="todo-textarea"
                            rows="3"
                        />
                    </div>
                    
                    <div className="form-actions">
                        <button type="submit" className="add-btn">
                            Add Todo
                        </button>
                        <button 
                            type="button" 
                            onClick={handleCancel} 
                            className="cancel-btn"
                        >
                            Cancel
                        </button>
                    </div>
                </>
            )}
        </form>
    );
};

TodoForm.defaultProps = {
    onSubmit: () => {}
};

export default TodoForm;