import React, { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user"); // default user
  const [touched, setTouched] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!email) return;
    onLogin({ email: email.trim(), role });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              aria-label="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
              required
              className={
                "block w-full px-4 py-2 rounded-lg border text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700 " +
                "placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 " +
                (touched && !email
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-200 dark:border-gray-600")
              }
            />
            {touched && !email && (
              <p className="mt-1 text-xs text-red-500">Email is required.</p>
            )}
          </div>

          <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
            >
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="block w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                         placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 border-gray-200 dark:border-gray-600"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700
                         focus:outline-none focus:ring-2 focus:ring-indigo-400 text-white font-medium shadow-sm transition"
            >
              Login
            </button>
          </div>
        </form>

        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          By logging in you accept our <span className="underline">terms</span>.
        </p>
      </div>
    </div>
  );
}

export default Login;
