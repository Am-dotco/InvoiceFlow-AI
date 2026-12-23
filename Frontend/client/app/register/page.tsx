"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleRegister = async () => {

    try {

      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data =
        await response.json();

      if (response.ok) {

        alert(
          "Registration Successful ✅"
        );

        router.push("/login");

      } else {

        alert(
          data.message ||
            "Registration Failed"
        );

      }

    } catch (error) {

      alert("Server Error");

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-emerald-700 to-teal-900 flex items-center justify-center p-6">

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
          duration: 0.6,
        }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-10 rounded-3xl w-full max-w-md"
      >

        <h1 className="text-5xl text-white font-bold text-center">
          Join Us
        </h1>

        <p className="text-center text-gray-300 mt-3 mb-8">
          Create your InvoiceFlow account
        </p>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-4 bg-white/20 text-white placeholder-gray-300 outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-4 bg-white/20 text-white placeholder-gray-300 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 rounded-xl mb-6 bg-white/20 text-white placeholder-gray-300 outline-none"
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 hover:bg-green-600 transition-all text-white p-4 rounded-xl font-semibold"
        >
          {loading
            ? "Please Wait..."
            : "Create Account"}
        </button>

        <div className="text-center mt-6">

          <p className="text-gray-300">
            Already have an account?
          </p>

          <Link
            href="/login"
            className="text-yellow-300 font-semibold hover:underline"
          >
            Login Here
          </Link>

        </div>

      </motion.div>

    </div>
  );
}