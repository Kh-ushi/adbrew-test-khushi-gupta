import React from 'react'
import "./TodoForm.css"

function TodoForm({ onSubmit }) {

    const [formData, setFormData] = React.useState({
        title: '',
        description: ''
    });

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    }

    

    return (
        <div className='todo-form'>
            <form onSubmit={handleOnSubmit}>
                <input name='title' type='text' placeholder='Title' value={formData.title} onChange={handleOnChange} />
                <textarea name='description' placeholder='Enter your todo here...' value={formData.description} onChange={handleOnChange} />
                <button type='submit'>Create Todo</button>
            </form>
        </div>
    )
}

export default TodoForm;