"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            password,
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

        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        router.push("/dashboard");
      } else {
        alert(
          data.message ||
            "Login Failed"
        );
      }
    } catch (error) {
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-800 to-purple-900 flex items-center justify-center p-6">

      <motion.div
        initial={{
          opacity: 0,
          y: 60,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
        }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-10 rounded-3xl w-full max-w-md"
      >

        <h1 className="text-5xl font-bold text-white text-center">
          InvoiceFlow
        </h1>

        <p className="text-center text-gray-300 mt-3 mb-8">
          Sign in to continue
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-4 bg-white/20 text-white placeholder-gray-300 outline-none"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-6 bg-white/20 text-white placeholder-gray-300 outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 hover:bg-blue-600 transition-all text-white p-4 rounded-xl font-semibold"
        >
          {loading
            ? "Please Wait..."
            : "Login"}
        </button>
        <div className="text-center mt-4 mb-4">
  <a
    href="/forgot-password"
    className="text-yellow-300 hover:underline"
  >
    Forgot Password?
  </a>
</div>

        <div className="text-center mt-6">

          <p className="text-gray-300">
            Don't have an account?
          </p>

          <Link
            href="/register"
            className="text-cyan-300 font-semibold hover:underline"
          >
            Create Account
          </Link>

        </div>

      </motion.div>

    </div>
  );
}