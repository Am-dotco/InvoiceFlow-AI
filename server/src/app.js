const express = require("express");
const cors = require("cors");

require("./config/db");

const customerRoutes = require("./routes/customerRoutes");
const productRoutes = require("./routes/productRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const pdfRoutes = require("./routes/pdfRoutes");
const authRoutes = require("./routes/authRoutes");
const businessRoutes = require("./routes/businessRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/customers", customerRoutes);
app.use("/products", productRoutes);
app.use("/invoices", invoiceRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/pdf", pdfRoutes);
app.use("/auth", authRoutes);
app.use("/businesses", businessRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "InvoiceFlow Backend Running",
  });
});

module.exports = app;