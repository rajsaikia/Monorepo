import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Todo {
  text: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  addTodo: (text: string) => void;
  removeTodo: (index: number) => void;
  toggleTodo: (index: number) => void;
  completedTodos: () => Todo[];
}

export const useTodoStore = create<TodoState>(
  persist(
    (set: any, get: any) => ({
      todos: [],
      addTodo: (text: string) => set((state: TodoState) => ({ todos: [...state.todos, { text, completed: false }] })),
      removeTodo: (index: number) => set((state: TodoState) => ({ todos: state.todos.filter((_: Todo, i: number) => i !== index) })),
      toggleTodo: (index: number) => set((state: TodoState) => ({
        todos: state.todos.map((todo: Todo, i: number) => i === index ? { ...todo, completed: !todo.completed } : todo)
      })),
      completedTodos: () => get().todos.filter((todo: Todo) => todo.completed),
    }),
    {
      name: 'todo-storage', // name for localStorage
    }
  )
);
