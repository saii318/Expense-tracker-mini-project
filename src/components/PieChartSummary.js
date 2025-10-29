import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

const COLORS = ['#ff4e50', '#19b98b', '#2e3192', '#30c5ff', '#35d8e0'];

export const PieChartSummary = () => {
  const { transactions } = useContext(GlobalContext);
  if (!transactions.length) return null;

  // Only expenses, grouped by label
  const expenseData = transactions
    .filter(t => t.amount < 0)
    .map((t, idx) => ({
      name: t.text,
      value: Math.abs(t.amount)
    }));

  // If there are no expenses, show nothing
  if (!expenseData.length) return null;

  return (
    <div className="pie-section">
      <h4>Expense Breakdown</h4>
      <ResponsiveContainer width="100%" minWidth={200} height={260}>
        <PieChart>
          <Pie
            data={expenseData}
            cx="50%"
            cy="50%"
            label={({ name, percent }) =>
              `${name} (${Math.round(percent * 100)}%)`
            }
            outerRadius={100}
            dataKey="value"
          >
            {expenseData.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
          <Tooltip formatter={(value) => [`₹${value}`, "Amount"]} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
