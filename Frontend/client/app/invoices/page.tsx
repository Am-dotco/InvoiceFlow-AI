"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";

export default function InvoicesPage() {
  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");

  const [customers, setCustomers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/customers")
      .then((res) => res.json())
      .then((data) => setCustomers(data));

    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));

    fetch("http://localhost:5000/invoices")
      .then((res) => res.json())
      .then((data) => setInvoices(data));
  }, []);

  const selectedProduct = products.find(
    (product) => product.id === Number(productId)
  );

  const productPrice = selectedProduct
    ? Number(selectedProduct.price)
    : 0;

  const subtotal =
    productPrice * Number(quantity || 0);

  const gst =
    subtotal * 0.18;

  const grandTotal =
    subtotal + gst;

  const createInvoice = async () => {
    if (
      !customerId ||
      !productId ||
      !quantity
    ) {
      return;
    }

    const response = await fetch(
      "http://localhost:5000/invoices",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_id: customerId,
          product_id: productId,
          quantity,
          total_amount: grandTotal,
        }),
      }
    );

    const result = await response.json();

    setInvoices([
      {
        id: result.id,
        invoice_number:
          result.invoiceNumber,
        gst_amount: result.gst,
        customer_id: customerId,
        product_id: productId,
        quantity,
        total_amount: grandTotal,
      },
      ...invoices,
    ]);

    setProductId("");
    setQuantity("1");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1 p-8">

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-xl mb-8">
          <h1 className="text-4xl font-bold">
            Invoice Builder 🧾
          </h1>

          <p className="mt-2">
            Create professional invoices
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">

          <h2 className="text-xl font-bold mb-6">
            Create Invoice
          </h2>

          <div className="grid md:grid-cols-4 gap-4">

            <select
              className="border p-3 rounded-xl"
              value={customerId}
              onChange={(e) =>
                setCustomerId(
                  e.target.value
                )
              }
            >
              <option value="">
                Select Customer
              </option>

              {customers.map(
                (customer) => (
                  <option
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.name}
                  </option>
                )
              )}
            </select>

            <select
              className="border p-3 rounded-xl"
              value={productId}
              onChange={(e) =>
                setProductId(
                  e.target.value
                )
              }
            >
              <option value="">
                Select Product
              </option>

              {products.map(
                (product) => (
                  <option
                    key={product.id}
                    value={product.id}
                  >
                    {product.name}
                  </option>
                )
              )}
            </select>

            <input
              type="number"
              className="border p-3 rounded-xl"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  e.target.value
                )
              }
            />

            <button
              onClick={createInvoice}
              className="bg-purple-600 text-white rounded-xl"
            >
              Create
            </button>

          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-6">

            <div className="bg-slate-100 p-4 rounded-xl">
              <h3 className="font-bold">
                Product Price
              </h3>

              <p className="text-2xl text-blue-600 font-bold">
                ₹{productPrice}
              </p>
            </div>

            <div className="bg-slate-100 p-4 rounded-xl">
              <h3 className="font-bold">
                GST (18%)
              </h3>

              <p className="text-2xl text-orange-600 font-bold">
                ₹{gst.toFixed(2)}
              </p>
            </div>

            <div className="bg-slate-100 p-4 rounded-xl">
              <h3 className="font-bold">
                Grand Total
              </h3>

              <p className="text-3xl text-purple-600 font-bold">
                ₹{grandTotal.toFixed(2)}
              </p>
            </div>

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-6">
            Invoice History
          </h2>

          <table className="w-full">

            <thead>
              <tr className="bg-slate-100">

                <th className="p-4 text-left">
                  Invoice No
                </th>

                <th className="p-4 text-left">
                  Customer
                </th>

                <th className="p-4 text-left">
                  Product
                </th>

                <th className="p-4 text-left">
                  Qty
                </th>

                <th className="p-4 text-left">
                  GST
                </th>

                <th className="p-4 text-left">
                  Total
                </th>

                <th className="p-4 text-left">
                  PDF
                </th>

              </tr>
            </thead>

            <tbody>

              {invoices.map(
                (invoice: any) => (
                  <tr
                    key={invoice.id}
                    className="border-t"
                  >

                    <td className="p-4 font-semibold">
                      {invoice.invoice_number}
                    </td>

                    <td className="p-4">
                      {invoice.customer_id}
                    </td>

                    <td className="p-4">
                      {invoice.product_id}
                    </td>

                    <td className="p-4">
                      {invoice.quantity}
                    </td>

                    <td className="p-4">
                      ₹{invoice.gst_amount}
                    </td>

                    <td className="p-4">
                      ₹{invoice.total_amount}
                    </td>

                    <td className="p-4">
                      <a
                        href={`http://localhost:5000/pdf/${invoice.id}`}
                        target="_blank"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                      >
                        PDF
                      </a>
                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}