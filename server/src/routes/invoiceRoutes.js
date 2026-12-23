const express = require("express");
const db = require("../config/db");

const router = express.Router();

router.get("/", (req, res) => {

  const business_id =
    req.query.business_id;

  db.query(
    `
    SELECT *
    FROM invoices
    WHERE business_id = ?
    ORDER BY id DESC
    `,
    [business_id],
    (err, results) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json(results);

    }
  );
});

router.post("/", (req, res) => {

  const {
    customer_id,
    product_id,
    quantity,
    total_amount,
    business_id,
  } = req.body;

  db.query(
    "SELECT MAX(id) AS lastId FROM invoices",
    (err, rows) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      const nextId =
        (rows[0].lastId || 0) + 1;

      const invoiceNumber =
        `INV-${String(nextId).padStart(4, "0")}`;

      const gst =
        Number(total_amount) * 0.18;

      db.query(
        `
        INSERT INTO invoices
        (
          invoice_number,
          customer_id,
          product_id,
          quantity,
          total_amount,
          gst_amount,
          business_id
        )
        VALUES (?,?,?,?,?,?,?)
        `,
        [
          invoiceNumber,
          customer_id,
          product_id,
          quantity,
          total_amount,
          gst,
          business_id,
        ],
        (err, result) => {

          if (err) {
            return res.status(500).json({
              error: err.message,
            });
          }

          res.json({
            message:
              "Invoice Created",
            id: result.insertId,
            invoiceNumber,
            gst,
          });

        }
      );

    }
  );

});

module.exports = router;