import { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    password: "",
    role: "student", // default role
  });

  const submitForm = async (event) => {
    event.preventDefault();
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    };

    const res = await fetch("http://localhost:4000/api/auth/signup", options);
    const data = await res.json();
    localStorage.setItem("token",data.token); // log the response
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="flex w-[900px] bg-white shadow-lg rounded-xl overflow-hidden">

        {/* LEFT SIDE FORM */}
        <div className="w-1/2 flex flex-col justify-center p-10">
          <h2 className="text-3xl font-bold text-center mb-6">Register</h2>

          <form onSubmit={submitForm} className="flex flex-col gap-4">

            <div className="flex flex-col">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter Name"
                onChange={(event) =>
                  setUserDetails((data) => ({ ...data, name: event.target.value }))
                }
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter Email"
                onChange={(event) =>
                  setUserDetails((data) => ({ ...data, email: event.target.value }))
                }
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter Password"
                onChange={(event) =>
                  setUserDetails((data) => ({ ...data, password: event.target.value }))
                }
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            {/* ROLE SELECTOR */}
            <div className="flex flex-col">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                value={userDetails.role}
                onChange={(event) =>
                  setUserDetails((data) => ({ ...data, role: event.target.value }))
                }
                className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>

            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>

            <button className="bg-sky-500 text-white p-2 rounded-md mt-4 hover:bg-sky-600 transition">
              Register
            </button>

          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="w-1/2 bg-sky-50 flex items-center justify-center">
          <img
            className="w-96 object-contain"
            src="https://illustrations.popsy.co/gray/web-design.svg"
            alt="Register Illustration"
          />
        </div>

      </div>
    </div>
  );
};

export default Register;