const express = require("express");
const PDFDocument = require("pdfkit");
const db = require("../config/db");

const router = express.Router();

router.get("/:id", (req, res) => {

  const invoiceId = req.params.id;

  db.query(
    `
    SELECT
      i.*,
      c.name AS customer_name,
      p.name AS product_name,
      p.price,

      b.business_name,
      b.gstin,
      b.phone,
      b.email,
      b.address

    FROM invoices i

    LEFT JOIN customers c
      ON c.id = i.customer_id

    LEFT JOIN products p
      ON p.id = i.product_id

    LEFT JOIN businesses b
      ON b.id = i.business_id

    WHERE i.id = ?
    `,
    [invoiceId],
    (err, results) => {

      if (err || results.length === 0) {
        return res.status(404).json({
          message: "Invoice Not Found",
        });
      }

      const invoice = results[0];

      const doc = new PDFDocument({
        margin: 50,
      });

      res.setHeader(
        "Content-Type",
        "application/pdf"
      );

      res.setHeader(
        "Content-Disposition",
        `attachment; filename=${invoice.invoice_number}.pdf`
      );

      doc.pipe(res);

      // HEADER

      doc
        .fontSize(24)
        .text(
          invoice.business_name || "Business",
          {
            align: "center",
          }
        );

      doc.moveDown(0.5);

      doc
        .fontSize(10)
        .text(
          `GSTIN : ${invoice.gstin || "-"}`
        );

      doc.text(
        `Phone : ${invoice.phone || "-"}`
      );

      doc.text(
        `Email : ${invoice.email || "-"}`
      );

      doc.text(
        `Address : ${invoice.address || "-"}`
      );

      doc.moveDown();

      doc.moveTo(50, 170)
        .lineTo(550, 170)
        .stroke();

      doc.moveDown();

      doc
        .fontSize(20)
        .text("INVOICE", {
          align: "center",
        });

      doc.moveDown();

      doc.fontSize(12);

      doc.text(
        `Invoice No : ${invoice.invoice_number}`
      );

      doc.text(
        `Date : ${new Date(
          invoice.created_at
        ).toLocaleDateString()}`
      );

      doc.moveDown();

      doc.text(
        `Customer : ${invoice.customer_name}`
      );

      doc.moveDown();

      doc.moveTo(50, 290)
        .lineTo(550, 290)
        .stroke();

      doc.moveDown();

      doc.fontSize(14);

      doc.text(
        `Product : ${invoice.product_name}`
      );

      doc.text(
        `Quantity : ${invoice.quantity}`
      );

      doc.text(
        `Price : ₹${invoice.price}`
      );

      doc.moveDown();

      doc.moveTo(50, 380)
        .lineTo(550, 380)
        .stroke();

      doc.moveDown();

      doc.text(
        `GST Amount : ₹${invoice.gst_amount}`
      );

      doc.text(
        `Grand Total : ₹${invoice.total_amount}`
      );

      doc.moveDown(3);

      doc.text(
        "Authorised Signature",
        {
          align: "right",
        }
      );

      doc.moveDown(2);

      doc.text(
        "Thank You For Your Business",
        {
          align: "center",
        }
      );

      doc.end();

    }
  );

});

module.exports = router;