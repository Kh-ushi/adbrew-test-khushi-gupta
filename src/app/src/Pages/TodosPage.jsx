import { useState, useEffect } from 'react';
import TodoForm from './TodoForm';
import axios from 'axios';
import "./TodoPage.css";
import TodoItem from './TodoItem';

function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error,setError]=useState(null);
  

  const fetchTodos = async () => {
    try {
      setError(null);
      const response = await axios.get('http://localhost:8000/todos');
      setTodos(response.data);
    } catch (error) {
      setError('Failed to load todos. Please try again.');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (data) => {
    try {
      setLoading(true);
      await axios.post('http://localhost:8000/todos', data);
      await fetchTodos();
    } catch (err) {
      setError('Failed to create todo.');
      setLoading(false);
      console.log(err);
    }
  };

  

  useEffect(() => {
    setLoading(true);
    fetchTodos();
  }, []);

  return (
    <div className="todos-page">
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
        {error && <p className="error-message">{error}</p>}

          <h1>List of Todos</h1>

          {todos.length === 0 ? (
            <div className="empty-state">
              <h2>Add Todos Like:-</h2>
              <ul>
                <li>Title: Buy Groceries, Description: Buy milk, eggs, and bread.</li>
                <li>Title: Morning Jog, Description: Jog for 30 minutes.</li>
                <li>Title: Read Book, Description: Read for 1 hour.</li>
              </ul>
            </div>
          ) : (
            <ul className="todo-list">
              {todos.map((todo) => (
               <TodoItem todo={todo}></TodoItem>
              ))}
            </ul>
          )}

          <TodoForm onSubmit={addTodo} />
        </>
      )}
    </div>
  );
}

export default TodosPage;
