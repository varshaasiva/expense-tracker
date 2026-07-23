import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import "./App.css";
import MonthlyReport from "./MonthlyReport";



function ExpenseApp() {



  const [page, setPage] = useState("login");



  const [loginEmail, setLoginEmail] =
    useState("");

  const [loginPassword, setLoginPassword] =
    useState("");



  const [name, setName] =
    useState("");

  const [registerEmail, setRegisterEmail] =
    useState("");

  const [registerPassword, setRegisterPassword] =
    useState("");



  const [user, setUser] =
    useState(null);




  const [title, setTitle] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [category, setCategory] =
    useState("");


 

  const [expenses, setExpenses] =
    useState([]);




  const [message, setMessage] =
    useState("");



  const navigate =
    useNavigate();



  useEffect(() => {

    const token =
      localStorage.getItem("token");

    const savedUser =
      localStorage.getItem("user");


    if (token) {

      setPage("dashboard");

    }


    if (savedUser) {

      setUser(
        JSON.parse(savedUser)
      );

    }

  }, []);




  const registerUser = async (e) => {

    e.preventDefault();

    setMessage("");


    try {

      const response =
        await fetch(
          "http://localhost:5000/api/auth/register",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({

              name: name,

              email:
                registerEmail,

              password:
                registerPassword,

            }),
          }
        );


      const data =
        await response.json();


      if (response.ok) {

        setMessage(
          "Registration successful! Please login."
        );


        setName("");

        setRegisterEmail("");

        setRegisterPassword("");


      } else {

        setMessage(
          data.message ||
          "Registration failed"
        );

      }


    } catch (error) {

      console.log(error);

      setMessage(
        "Server error"
      );

    }

  };




  const loginUser = async (e) => {

    e.preventDefault();

    setMessage("");


    try {

      const response =
        await fetch(
          "http://localhost:5000/api/auth/login",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({

              email:
                loginEmail,

              password:
                loginPassword,

            }),
          }
        );


      const data =
        await response.json();


      if (response.ok) {

   

        localStorage.setItem(
          "token",
          data.token
        );



        if (data.user) {

          localStorage.setItem(
            "user",
            JSON.stringify(
              data.user
            )
          );


          setUser(
            data.user
          );

        }


        setPage(
          "dashboard"
        );


        setLoginEmail("");

        setLoginPassword("");

        setMessage("");



        getExpenses();


      } else {

        setMessage(
          data.message ||
          "Invalid Credentials"
        );

      }


    } catch (error) {

      console.log(error);

      setMessage(
        "Server error"
      );

    }

  };




  const getExpenses = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );


      const response =
        await fetch(
          "http://localhost:5000/api/expenses",
          {
            method: "GET",

            headers: {

              Authorization:
                `Bearer ${token}`,

            },
          }
        );


      const data =
        await response.json();


      if (response.ok) {

        setExpenses(
          data
        );

      }


    } catch (error) {

      console.log(error);

    }

  };




  const addExpense = async (e) => {

    e.preventDefault();

    setMessage("");


    if (
      !title ||
      !amount ||
      !category
    ) {

      setMessage(
        "Please fill all fields"
      );

      return;

    }


    try {

      const token =
        localStorage.getItem(
          "token"
        );


      const response =
        await fetch(
          "http://localhost:5000/api/expenses",
          {
            method: "POST",

            headers: {

              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,

            },


            body: JSON.stringify({

              title:
                title,

              amount:
                Number(amount),

              category:
                category,

            }),

          }
        );


      const data =
        await response.json();


      if (response.ok) {

        setMessage(
          "Expense added successfully!"
        );


        setTitle("");

        setAmount("");

        setCategory("");


   

        getExpenses();


      } else {

        setMessage(
          data.message ||
          "Failed to add expense"
        );

      }


    } catch (error) {

      console.log(error);

      setMessage(
        "Server error"
      );

    }

  };




  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );


    setUser(null);

    setExpenses([]);


    setPage(
      "login"
    );

  };




  const totalExpense =
    expenses.reduce(
      (total, expense) => {

        return (
          total +
          Number(
            expense.amount
          )
        );

      },

      0
    );


  if (page === "register") {

    return (

      <div className="auth-container">

        <div className="auth-card">

          <h1>
            💰 Expense Tracker
          </h1>


          <h2>
            Create Account
          </h2>


          <form
            onSubmit={
              registerUser
            }
          >

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
            />


            <input
              type="email"
              placeholder="Enter Email"
              value={
                registerEmail
              }
              onChange={(e) =>
                setRegisterEmail(
                  e.target.value
                )
              }
            />


            <input
              type="password"
              placeholder="Enter Password"
              value={
                registerPassword
              }
              onChange={(e) =>
                setRegisterPassword(
                  e.target.value
                )
              }
            />


            <button
              type="submit"
            >
              Register
            </button>

          </form>


          <p className="message">
            {message}
          </p>


          <p>
            Already have an account?
          </p>


          <button
            className="link-button"
            onClick={() => {

              setPage(
                "login"
              );

              setMessage("");

            }}
          >
            Go to Login
          </button>

        </div>

      </div>

    );

  }


  // ==================================================
  // LOGIN PAGE
  // ==================================================

  if (page === "login") {

    return (

      <div className="auth-container">

        <div className="auth-card">

          <h1>
            💰 Expense Tracker
          </h1>


          <h2>
            Login
          </h2>


          <form
            onSubmit={
              loginUser
            }
          >

            <input
              type="email"
              placeholder="Enter Email"
              value={
                loginEmail
              }
              onChange={(e) =>
                setLoginEmail(
                  e.target.value
                )
              }
            />


            <input
              type="password"
              placeholder="Enter Password"
              value={
                loginPassword
              }
              onChange={(e) =>
                setLoginPassword(
                  e.target.value
                )
              }
            />


            <button
              type="submit"
            >
              Login
            </button>

          </form>


          <p className="message">
            {message}
          </p>


          <p>
            Don't have an account?
          </p>


          <button
            className="link-button"
            onClick={() => {

              setPage(
                "register"
              );

              setMessage("");

            }}
          >
            Create New Account
          </button>

        </div>

      </div>

    );

  }


  // ==================================================
  // DASHBOARD
  // ==================================================

  return (

    <div className="app-container">


      {/* =========================
          HEADER
      ========================= */}

      <header className="header">

        <div className="logo">
          💰 Expense Tracker
        </div>


        <div>

          <button
            onClick={() =>
              navigate(
                "/monthly-report"
              )
            }
          >
            📊 Monthly Report
          </button>


          <button
            onClick={
              logout
            }
            style={{
              marginLeft: "10px",
            }}
          >
            Logout
          </button>

        </div>

      </header>


      {/* =========================
          DASHBOARD
      ========================= */}

      <main className="dashboard">


        {/* WELCOME */}

        <div className="welcome">

          <h2>
            Welcome
            {user
              ? `, ${user.name}`
              : ""}
            ! 👋
          </h2>

          <p>
            Manage your expenses easily.
          </p>

        </div>


        {/* TOTAL EXPENSE */}

        <div className="total-card">

          <h3>
            Total Expenses
          </h3>


          <h1>
            ₹{totalExpense}
          </h1>

        </div>


        {/* ADD EXPENSE */}

        <div className="expense-form-card">

          <h2>
            Add New Expense
          </h2>


          <form
            className="expense-form"
            onSubmit={
              addExpense
            }
          >

            <input
              type="text"
              placeholder="Expense Title"
              value={title}
              onChange={(e) =>
                setTitle(
                  e.target.value
                )
              }
            />


            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }
            />


            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value
                )
              }
            />


            <button
              type="submit"
            >
              Add Expense
            </button>

          </form>


          <p className="message">
            {message}
          </p>

        </div>


        {/* EXPENSE LIST */}

        <div className="expenses-card">

          <h2>
            Your Expenses
          </h2>


          {expenses.length === 0 ? (

            <p>
              No expenses found.
            </p>

          ) : (

            expenses.map(
              (expense) => (

                <div
                  className="expense-item"
                  key={
                    expense._id
                  }
                >

                  <div>

                    <div className="expense-title">

                      {expense.title}

                    </div>


                    <div className="expense-category">

                      Category:
                      {" "}
                      {expense.category}

                    </div>

                  </div>


                  <div className="expense-amount">

                    ₹
                    {expense.amount}

                  </div>

                </div>

              )
            )

          )}

        </div>

      </main>

    </div>

  );

}


// ==================================================
// ROUTER
// ==================================================

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN / DASHBOARD */}

        <Route
          path="/"
          element={
            <ExpenseApp />
          }
        />


        {/* MONTHLY REPORT */}

        <Route
          path="/monthly-report"
          element={
            <MonthlyReport />
          }
        />

      </Routes>

    </BrowserRouter>

  );

}


export default App;