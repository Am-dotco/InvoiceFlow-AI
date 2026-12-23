"use client";

import { useEffect, useState } from "react";

export default function CustomersPage() {
  const [name, setName] = useState("");
  const [customers, setCustomers] = useState<any[]>([]);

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
      `http://localhost:5000/customers?business_id=${user.business_id}`
    )
      .then((res) => res.json())
      .then((data) => setCustomers(data));
  }, []);

  const addCustomer = async () => {
    if (!name) return;

    const response = await fetch(
      "http://localhost:5000/customers",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name,
          business_id:
            user.business_id,
        }),
      }
    );

    const result =
      await response.json();

    setCustomers([
      ...customers,
      {
        id: result.id,
        name,
        business_id:
          user.business_id,
      },
    ]);

    setName("");
  };

  const editCustomer = async (
    id: number
  ) => {
    const newName = prompt(
      "Enter New Name"
    );

    if (!newName) return;

    await fetch(
      `http://localhost:5000/customers/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name: newName,
        }),
      }
    );

    setCustomers(
      customers.map(
        (customer) =>
          customer.id === id
            ? {
                ...customer,
                name: newName,
              }
            : customer
      )
    );
  };

  const deleteCustomer = async (
    id: number
  ) => {
    await fetch(
      `http://localhost:5000/customers/${id}`,
      {
        method: "DELETE",
      }
    );

    setCustomers(
      customers.filter(
        (customer) =>
          customer.id !== id
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl mb-8">

        <h1 className="text-4xl font-bold">
          Customers 👥
        </h1>

        <p className="mt-2">
          Manage your customers
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">

        <h2 className="text-xl font-semibold mb-4">
          Add Customer
        </h2>

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Customer Name"
            className="border p-3 rounded-xl flex-1"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
          />

          <button
            onClick={addCustomer}
            className="bg-blue-600 text-white px-6 rounded-xl"
          >
            Add
          </button>

        </div>

      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Customer List
          </h2>

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
            {customers.length}
            {" "}
            Customers
          </span>

        </div>

        <table className="w-full">

          <thead>
            <tr className="bg-slate-100">

              <th className="text-left p-4">
                ID
              </th>

              <th className="text-left p-4">
                Customer Name
              </th>

              <th className="text-left p-4">
                Status
              </th>

              <th className="text-left p-4">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {customers.map(
              (customer: any) => (
                <tr
                  key={customer.id}
                  className="border-t"
                >

                  <td className="p-4">
                    {customer.id}
                  </td>

                  <td className="p-4">
                    {customer.name}
                  </td>

                  <td className="p-4">
                    Active
                  </td>

                  <td className="p-4">

                    <button
                      onClick={() =>
                        editCustomer(
                          customer.id
                        )
                      }
                      className="bg-green-500 text-white px-4 py-2 rounded-lg mr-2"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteCustomer(
                          customer.id
                        )
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}