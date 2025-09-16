
"use client";
import ReduxProvider from '../ReduxProvider';
import { TodoApp } from 'todo-app';

export default function TodoPage() {
  return (
    <ReduxProvider>
      <TodoApp />
    </ReduxProvider>
  );
}
