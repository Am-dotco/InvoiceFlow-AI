"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function BusinessProfilePage() {
  const [businessName, setBusinessName] =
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

  const user =
    typeof window !== "undefined"
      ? JSON.parse(
          localStorage.getItem("user") ||
            "{}"
        )
      : {};

  useEffect(() => {
    if (!user.business_id) return;

    fetch(
      `http://localhost:5000/businesses/${user.business_id}`
    )
      .then((res) => res.json())
      .then((data) => {
        setBusinessName(
          data.business_name || ""
        );

        setGstin(
          data.gstin || ""
        );

        setPhone(
          data.phone || ""
        );

        setEmail(
          data.email || ""
        );

        setAddress(
          data.address || ""
        );

        setInvoicePrefix(
          data.invoice_prefix || ""
        );
      });
  }, []);

  const updateBusiness =
    async () => {

      const response =
        await fetch(
          `http://localhost:5000/businesses/${user.business_id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              business_name:
                businessName,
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

      alert(data.message);
    };

  return (
    <div className="min-h-screen flex bg-slate-100">

      <Sidebar />

      <div className="flex-1 p-8">

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl text-white p-8 shadow-xl mb-8">

          <h1 className="text-4xl font-bold">
            Business Profile
          </h1>

          <p className="mt-2">
            Manage your company details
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
            rows={4}
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full mt-4"
          />

          <button
            onClick={updateBusiness}
            className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl"
          >
            Update Business
          </button>

        </div>

      </div>

    </div>
  );
}