import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function MonthlyReport() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    getMonthlyExpenses();
  }, []);

  const getMonthlyExpenses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/expenses",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const expenses = await response.json();

      const monthlyData = {};

      expenses.forEach((expense) => {
        const date = new Date(expense.date);

        const month = date.toLocaleString("default", {
          month: "short",
        });

        if (!monthlyData[month]) {
          monthlyData[month] = 0;
        }

        monthlyData[month] += Number(expense.amount);
      });

      const data = Object.keys(monthlyData).map((month) => ({
        month: month,
        amount: monthlyData[month],
      }));

      setChartData(data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Monthly Expense Report</h1>

      <h3>Month-wise Expense</h3>

      <div style={{ width: "100%", height: 400 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="amount"
              fill="#8884d8"
              name="Expense"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MonthlyReport;