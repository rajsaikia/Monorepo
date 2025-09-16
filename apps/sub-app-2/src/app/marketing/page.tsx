"use client";
import ReduxProvider from '../../../../master-app/src/app/ReduxProvider';
import { TodoApp } from 'todo-app';
import { Calculator } from 'sub-app-2-components';

export default function MarketingPage() {
  return (
    <ReduxProvider>
      <div style={{ maxWidth: 600, margin: '2rem auto', padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
        <h2>Marketing (Sub-App-2)</h2>
        <p>Welcome to the marketing page of Sub-App-2. Add your marketing content here.</p>
        <div style={{ marginTop: 32 }}>
          <TodoApp />
          <Calculator />
        </div>
      </div>
    </ReduxProvider>
  );
}
