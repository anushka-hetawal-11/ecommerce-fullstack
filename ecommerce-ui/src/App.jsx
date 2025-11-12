import React from 'react';
import AppRouter from './AppRouter.jsx';
import Header from './components/Header';
export default function App() {
  return (
    <div className="app-root">
      <Header />
      <main>
        <AppRouter />
      </main>
    </div>
  );
}
