"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function BusinessesPage() {
  const [businessName, setBusinessName] =
    useState("");

  const [ownerName, setOwnerName] =
    useState("");

  const [gstin, setGstin] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [invoicePrefix, setInvoicePrefix] =
    useState("");

  const [generatedUser, setGeneratedUser] =
    useState("");

  const [generatedPassword, setGeneratedPassword] =
    useState("");

  const createBusiness = async () => {
    const response = await fetch(
      "http://localhost:5000/businesses",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          business_name: businessName,
          owner_name: ownerName,
          gstin,
          phone,
          email,
          address,
          invoice_prefix:
            invoicePrefix,
        }),
      }
    );

    const data =
      await response.json();

    setGeneratedUser(
      data.username
    );

    setGeneratedPassword(
      data.password
    );

    setBusinessName("");
    setOwnerName("");
    setGstin("");
    setPhone("");
    setEmail("");
    setAddress("");
    setInvoicePrefix("");
  };

  return (
    <div className="min-h-screen flex bg-slate-100">

      <Sidebar />

      <div className="flex-1 p-8">

        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white p-8 rounded-3xl shadow-lg mb-8">

          <h1 className="text-4xl font-bold">
            Create Business
          </h1>

          <p className="mt-2">
            Add New Business
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Business Name"
              value={businessName}
              onChange={(e) =>
                setBusinessName(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Owner Name"
              value={ownerName}
              onChange={(e) =>
                setOwnerName(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="GSTIN"
              value={gstin}
              onChange={(e) =>
                setGstin(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) =>
                setPhone(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Invoice Prefix"
              value={invoicePrefix}
              onChange={(e) =>
                setInvoicePrefix(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl"
            />

          </div>

          <textarea
            placeholder="Business Address"
            value={address}
            onChange={(e) =>
              setAddress(
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full mt-4"
            rows={4}
          />

          <button
            onClick={createBusiness}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            Create Business
          </button>

          {generatedUser && (
            <div className="mt-8 bg-green-100 border border-green-300 rounded-2xl p-6">

              <h2 className="text-2xl font-bold text-green-700">
                Business Created ✅
              </h2>

              <div className="mt-4">

                <p className="text-lg">
                  Username:
                  <span className="font-bold ml-2">
                    {generatedUser}
                  </span>
                </p>

                <p className="text-lg mt-2">
                  Password:
                  <span className="font-bold ml-2">
                    {generatedPassword}
                  </span>
                </p>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}