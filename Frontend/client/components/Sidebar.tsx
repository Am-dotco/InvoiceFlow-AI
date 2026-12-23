import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-72 min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white shadow-2xl">

      <div className="p-6 border-b border-slate-700">
        <h1 className="text-3xl font-extrabold tracking-wide">
          InvoiceFlow
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Business Management Suite
        </p>
      </div>

      <nav className="p-5">
        <p className="text-slate-500 text-xs uppercase mb-3">
          Main Menu
        </p>

        <div className="space-y-3">

          <Link
            href="/dashboard"
            className="block p-3 rounded-xl bg-slate-800 hover:bg-blue-600 transition-all duration-300"
          >
            📊 Dashboard
          </Link>

          <Link
            href="/customers"
            className="block p-3 rounded-xl bg-slate-800 hover:bg-purple-600 transition-all duration-300"
          >
            👥 Customers
          </Link>

          <Link
            href="/products"
            className="block p-3 rounded-xl bg-slate-800 hover:bg-green-600 transition-all duration-300"
          >
            📦 Products
          </Link>

          <Link
            href="/invoices"
            className="block p-3 rounded-xl bg-slate-800 hover:bg-pink-600 transition-all duration-300"
          >
            🧾 Invoices
          </Link>

          <Link
            href="/login"
            className="block p-3 rounded-xl bg-slate-800 hover:bg-orange-600 transition-all duration-300"
          >
            🔐 Login
          </Link>

        </div>
      </nav>

      <div className="p-5 mt-10">
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <h3 className="font-semibold">
            InvoiceFlow AI
          </h3>

          <p className="text-slate-400 text-sm mt-2">
            Manage customers, products and invoices with ease.
          </p>
        </div>
      </div>

    </div>
  );
}