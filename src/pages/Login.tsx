"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, ArrowRight, ChevronLeft, Car } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "@/api/authApi";

export default function AuthPage() {
  const navigate = useNavigate();
  const [isLoginView, setIsLoginView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const response = isLoginView
        ? await loginUser({ email, password })
        : await registerUser({ fullName: name, email, password });

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      navigate("/collection");
    } catch (err: any) {
      // Better error messaging for Connection Refused
      if (err.message === "Network Error" || !err.response) {
        setErrorMessage("SERVER ERROR: Is your backend running on port 5010?");
      } else {
        setErrorMessage(err.response?.data?.message || "Auth failed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <motion.div className="w-full max-w-5xl bg-white border border-zinc-200 flex flex-col md:row shadow-2xl">
        
        {/* Left Side Branding */}
        <div className="w-full md:w-1/2 bg-zinc-950 p-10 text-white flex flex-col justify-between">
          <Link to="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ChevronLeft size={16} /> <span className="text-xs font-bold uppercase tracking-widest">Back</span>
          </Link>
          <div>
            <Car className="w-10 h-10 text-orange-500 mb-6" />
            <h1 className="text-5xl font-black uppercase leading-none mb-4">
              {isLoginView ? "System \nLogin" : "Register \nAccount"}
            </h1>
          </div>
          <div className="text-[10px] text-zinc-600 font-mono">STATUS: READY_FOR_AUTH</div>
        </div>

        {/* Right Side Form */}
        <div className="flex-1 p-8 md:p-16 bg-white">
          <h2 className="text-2xl font-black text-zinc-900 uppercase mb-8">
            {isLoginView ? "Sign In" : "Register"}
          </h2>

          {errorMessage && (
            <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-[10px] font-bold uppercase">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-5">
            {!isLoginView && (
              <InputField
                icon={User}
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e: any) => setName(e.target.value)}
              />
            )}

            <InputField
              icon={Mail}
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
            />

            <InputField
              icon={Lock}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e: any) => setPassword(e.target.value)}
            />

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-zinc-900 text-white font-bold uppercase py-4 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? "Connecting..." : isLoginView ? "Login" : "Create Account"}
              <ArrowRight size={16} />
            </button>
          </form>

          <button
            onClick={() => setIsLoginView(!isLoginView)}
            className="mt-8 text-zinc-500 text-xs font-bold uppercase hover:text-orange-600 transition-colors"
          >
            {isLoginView ? "Need an account? Register" : "Have an account? Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// Fixed InputField with Visible Text
function InputField({ icon: Icon, ...props }: any) {
  return (
    <div className="relative border-b-2 border-zinc-100 focus-within:border-orange-500 transition-colors">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 text-zinc-400">
        <Icon size={18} />
      </div>
      <input
        {...props}
        required
        className="w-full py-4 pl-8 pr-2 outline-none text-sm font-medium bg-white text-zinc-900 placeholder:text-zinc-300"
      />
    </div>
  );
}