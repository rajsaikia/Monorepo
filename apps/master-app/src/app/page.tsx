
"use client";
import styles from './page.module.css';
import ReduxProvider from './ReduxProvider';
import { TodoApp } from 'todo-app';
import { UserDetailsTable } from 'ui-components';

export default function Index() {
  return (
    <ReduxProvider>
      <div className={styles.page}>
        <div className="wrapper">
          <div className="container">
            <div id="welcome">
              <h1>
                <span> Hello there, </span>
                Welcome @my-monorepo/master-app 👋
              </h1>
            </div>
            <div style={{ margin: '2rem 0', padding: '1rem', border: '1px solid #eee', borderRadius: 8 }}>
              <h2>Todo App (Direct Integration)</h2>
              <TodoApp />
              <UserDetailsTable />
            </div>
          </div>
        </div>
      </div>
    </ReduxProvider>
  );
}
