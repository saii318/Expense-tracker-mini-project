import React, { useState } from 'react';
import { Balance } from './components/Balance';
import { IncomeExpense } from './components/IncomeExpense';
import { PieChartSummary } from './components/PieChartSummary';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';

function App() {
  // For basic 2-page navigation
  const [page, setPage] = useState('home');

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="nav-buttons">
        <button
          className={page === 'home' ? 'active' : ''}
          onClick={() => setPage('home')}
        >
          Home
        </button>
        <button
          className={page === 'add' ? 'active' : ''}
          onClick={() => setPage('add')}
        >
          Add Transaction
        </button>
      </div>
      {page === 'home' && (
        <>
          <Balance />
          <IncomeExpense />
          <PieChartSummary />
          <TransactionList />
        </>
      )}
      {page === 'add' && <AddTransaction />}
    </div>
  );
}

export default App;
