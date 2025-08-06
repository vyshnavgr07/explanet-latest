import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import { useLogin } from "../hooks/auth";

const Login = () => {
  const { error, loading, login, success } = useLogin();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      return alert("Please fill in all fields.");
    }
   await login({strLoginId:formData.email,strPassword:formData.password});
 
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-white to-green-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-6xl xl:max-w-[1800px] bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl flex flex-col lg:flex-row overflow-hidden border border-green-200"
      >
        {/* Left Section */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <img src="/logo.png" alt="Logo" className="w-12 h-12 mx-auto" />
          </motion.div>

          <motion.h2
            className="text-3xl font-extrabold text-center mt-6 text-green-700"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Welcome Back
          </motion.h2>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {/* Google Button */}
            <button
              type="button"
              className="w-full font-semibold shadow-md rounded-lg py-3 bg-white text-gray-700 flex items-center justify-center border hover:shadow-lg transition hover:scale-[1.02]"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5 mr-3"
              />
              Sign In with Google
            </button>

            {/* Divider */}
            <div className="my-8 border-b text-center">
              <div className="inline-block bg-white px-4 text-gray-600 text-sm font-medium">
                or sign in with email
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                <input
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 placeholder-gray-500 text-sm focus:outline-none focus:border-green-500 focus:bg-white"
                  type="text"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                <input
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 placeholder-gray-500 text-sm focus:outline-none focus:border-green-500 focus:bg-white"
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center transition ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <path d="M20 8v6M23 11h-6" />
                </svg>
                {loading ? "Signing In..." : "Sign In"}
              </motion.button>

              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}

              {success && (
                <p className="text-sm text-green-600 text-center">
                  Login successful!
                </p>
              )}

              <p className="text-xs text-gray-600 text-center mt-2">
                By signing in, you agree to our{" "}
                <a href="#" className="underline text-gray-800">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="underline text-gray-800">
                  Privacy Policy
                </a>
              </p>
            </form>
          </motion.div>
        </div>

        {/* Right Section */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="hidden lg:block lg:w-1/2 bg-green-50"
        >
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: "url('/dd1.png')" }}
          ></div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
