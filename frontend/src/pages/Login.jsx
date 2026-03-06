import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
    role: "student", // default role
  });

  const submitForm = async (event) => {
    event.preventDefault();

    try {
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginDetails),
      };

      const res = await fetch("http://localhost:4000/api/auth/login", options);
      const data = await res.json();

      if (res.ok) {
        // Store token and user info
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect based on selected role
        if (loginDetails.role === "teacher") {
          navigate("/teacher");
        } else {
          navigate("/student");
        }
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="flex w-[900px] bg-white shadow-lg rounded-xl overflow-hidden">

        {/* LEFT SIDE FORM */}
        <div className="w-1/2 flex flex-col justify-center p-10">
          <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

          <form onSubmit={submitForm} className="flex flex-col gap-4">

            <div className="flex flex-col">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter Email"
                value={loginDetails.email}
                onChange={(e) => setLoginDetails({ ...loginDetails, email: e.target.value })}
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter Password"
                value={loginDetails.password}
                onChange={(e) => setLoginDetails({ ...loginDetails, password: e.target.value })}
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            {/* Role Selector */}
            <div className="flex flex-col">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                value={loginDetails.role}
                onChange={(e) => setLoginDetails({ ...loginDetails, role: e.target.value })}
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>

            <p>
              Don’t have an account? <Link to="/register">Register</Link>
            </p>

            <button className="bg-sky-500 text-white p-2 rounded-md mt-4 hover:bg-sky-600 transition">
              Login
            </button>

          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="w-1/2 bg-sky-50 flex items-center justify-center">
          <img
            className="w-96 object-contain"
            src="https://illustrations.popsy.co/gray/web-design.svg"
            alt="Login Illustration"
          />
        </div>

      </div>
    </div>
  );
};

export default Login;