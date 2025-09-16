"use client";
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from './store.js';
import { addTodo, removeTodo, toggleTodo } from './todoSlice.js';

const TodoApp: React.FC = () => {
  const [input, setInput] = useState('');
  const todos = useSelector((state: RootState) => state.todo.todos);
  const dispatch = useDispatch<AppDispatch>();

  function handleAddTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    dispatch(addTodo(input.trim()));
    setInput('');
  }

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Todo App (Shared Library)</h2>
      <form onSubmit={handleAddTodo} style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a todo"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>
      <ul style={{ marginTop: 16 }}>
        {todos.map((todo, idx) => (
          <li key={idx + todo.text} style={{ padding: 4, borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
            <button
              type="button"
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                padding: 0,
                font: 'inherit',
                color: 'inherit',
              }}
              onClick={() => dispatch(toggleTodo(idx))}
              aria-pressed={todo.completed}
            >
              {todo.text}
            </button>
            <button onClick={() => dispatch(removeTodo(idx))} style={{ marginLeft: 8, color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
