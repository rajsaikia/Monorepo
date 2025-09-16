import { RootState } from './store.js';

export const selectCompletedTodos = (state: RootState) =>
  state.todo.todos.filter(todo => todo.completed);

export const selectTodoCount = (state: RootState) =>
  state.todo.todos.length;
