"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function ProductsPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState<any[]>([]);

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
      `http://localhost:5000/products?business_id=${user.business_id}`
    )
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const addProduct = async () => {
    if (!name || !price) return;

    const response = await fetch(
      "http://localhost:5000/products",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name,
          price,
          business_id:
            user.business_id,
        }),
      }
    );

    const result =
      await response.json();

    setProducts([
      ...products,
      {
        id: result.id,
        name,
        price,
        business_id:
          user.business_id,
      },
    ]);

    setName("");
    setPrice("");
  };

  const editProduct = async (
    id: number
  ) => {
    const newName = prompt(
      "Enter Product Name"
    );

    const newPrice = prompt(
      "Enter Product Price"
    );

    if (
      !newName ||
      !newPrice
    )
      return;

    await fetch(
      `http://localhost:5000/products/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name: newName,
          price: newPrice,
        }),
      }
    );

    setProducts(
      products.map(
        (product) =>
          product.id === id
            ? {
                ...product,
                name: newName,
                price:
                  newPrice,
              }
            : product
      )
    );
  };

  const deleteProduct = async (
    id: number
  ) => {
    await fetch(
      `http://localhost:5000/products/${id}`,
      {
        method: "DELETE",
      }
    );

    setProducts(
      products.filter(
        (product) =>
          product.id !== id
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <div className="flex-1 p-8">

        <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-3xl p-8 text-white shadow-xl mb-8">

          <h1 className="text-4xl font-bold">
            Products 📦
          </h1>

          <p className="mt-2 text-green-100">
            Manage your products
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">

          <h2 className="text-xl font-semibold mb-4">
            Add Product
          </h2>

          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Product Name"
              className="border p-3 rounded-xl flex-1"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
            />

            <input
              type="number"
              placeholder="Price"
              className="border p-3 rounded-xl"
              value={price}
              onChange={(e) =>
                setPrice(
                  e.target.value
                )
              }
            />

            <button
              onClick={addProduct}
              className="bg-green-600 hover:bg-green-700 text-white px-6 rounded-xl"
            >
              Add
            </button>

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              Product List
            </h2>

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
              {products.length}
              {" "}
              Products
            </span>

          </div>

          <div className="overflow-hidden rounded-2xl border">

            <table className="w-full">

              <thead>
                <tr className="bg-slate-100">

                  <th className="text-left p-4">
                    ID
                  </th>

                  <th className="text-left p-4">
                    Product
                  </th>

                  <th className="text-left p-4">
                    Price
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

                {products.map(
                  (product: any) => (
                    <tr
                      key={product.id}
                      className="border-t hover:bg-slate-50"
                    >

                      <td className="p-4">
                        {product.id}
                      </td>

                      <td className="p-4 font-medium">
                        {product.name}
                      </td>

                      <td className="p-4">
                        ₹{product.price}
                      </td>

                      <td className="p-4">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                          Active
                        </span>
                      </td>

                      <td className="p-4">

                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              editProduct(
                                product.id
                              )
                            }
                            className="bg-green-500 text-white px-4 py-2 rounded-lg"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              deleteProduct(
                                product.id
                              )
                            }
                            className="bg-red-500 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}