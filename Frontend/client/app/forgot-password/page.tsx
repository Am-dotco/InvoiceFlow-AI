"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ForgotPasswordPage() {

  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleReset = async () => {

    try {

      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/auth/forgot-password",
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

        alert(
          "Password Updated Successfully ✅"
        );

        router.push("/login");

      } else {

        alert(data.message);

      }

    } catch {

      alert("Server Error");

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-pink-700 to-purple-900 flex items-center justify-center">

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.5,
        }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 w-[420px]"
      >

        <h1 className="text-4xl text-white font-bold text-center">
          Forgot Password
        </h1>

        <p className="text-center text-gray-300 mt-3 mb-8">
          Reset your account password
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-4 bg-white/20 text-white"
        />

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-6 bg-white/20 text-white"
        />

        <button
          onClick={handleReset}
          className="w-full bg-red-500 hover:bg-red-600 text-white p-4 rounded-xl"
        >
          {
            loading
              ? "Updating..."
              : "Reset Password"
          }
        </button>

      </motion.div>

    </div>
  );
}