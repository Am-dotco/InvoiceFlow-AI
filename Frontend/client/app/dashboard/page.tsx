"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../components/Sidebar";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const savedUser =
      localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <div className="flex-1">

        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 shadow-lg flex justify-between items-center">

          <div>
            <h1 className="text-4xl font-bold">
              Welcome Back 👋
            </h1>

            <p className="mt-2 text-blue-100">
              Manage your customers, products and invoices from one place.
            </p>

            {user && (
              <p className="mt-3 text-sm">
                Logged in as:
                <span className="font-bold ml-2">
                  {user.email}
                </span>
              </p>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-5 py-3 rounded-xl hover:bg-red-600"
          >
            Logout
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
            <h3 className="text-gray-500">
              Total Customers
            </h3>

            <p className="text-4xl font-bold text-blue-600 mt-3">
              120
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
            <h3 className="text-gray-500">
              Products
            </h3>

            <p className="text-4xl font-bold text-green-600 mt-3">
              85
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
            <h3 className="text-gray-500">
              Revenue
            </h3>

            <p className="text-4xl font-bold text-purple-600 mt-3">
              ₹5.4L
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">
              Recent Activity
            </h2>

            <ul className="space-y-3">
              <li>✅ New customer added</li>
              <li>✅ Product updated</li>
              <li>✅ Invoice generated</li>
              <li>✅ Payment received</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <button className="bg-blue-600 text-white p-3 rounded-xl">
                Add Customer
              </button>

              <button className="bg-green-600 text-white p-3 rounded-xl">
                Add Product
              </button>

              <button className="bg-purple-600 text-white p-3 rounded-xl">
                Generate Invoice
              </button>

              <button className="bg-orange-600 text-white p-3 rounded-xl">
                View Reports
              </button>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}