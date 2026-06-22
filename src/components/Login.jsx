import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Validation
    if (!login.email.trim()) newErrors.email = "Email is required";
    if (!login.password) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Fetch user from local storage
    const storedUser = JSON.parse(localStorage.getItem("user"));

    // Authentication Logic
    if (!storedUser) {
      setErrors({ form: "No account found. Please sign up first." });
      return;
    }

    if (
      storedUser.email === login.email &&
      storedUser.password === login.password
    ) {
      alert("Login successful!");
      localStorage.setItem("token", "login");
      navigate("/");
    } else {
      setErrors({ form: "Invalid email or password." });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4 transition-colors duration-200">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 transition-colors duration-200">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center mb-6 transition-colors duration-200">
          Welcome Back
        </h2>

        {/* Top-level form error */}
        {errors.form && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 dark:border-red-800 text-red-700 dark:text-red-400 text-sm transition-colors duration-200">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-200">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={login.email}
              onChange={(e) => setLogin({ ...login, email: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg outline-none transition-colors bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                errors.email
                  ? "border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-500/50"
                  : "border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-500/50"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-200">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={login.password}
              onChange={(e) => setLogin({ ...login, password: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg outline-none transition-colors bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                errors.password
                  ? "border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-500/50"
                  : "border-gray-300 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-500/50"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 dark:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-all duration-200 mt-4"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
