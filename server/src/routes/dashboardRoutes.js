const express = require("express");
const db = require("../config/db");

const router = express.Router();

router.get("/", (req, res) => {
  db.query(
    `
    SELECT
      (SELECT COUNT(*) FROM customers) AS customers,
      (SELECT COUNT(*) FROM products) AS products
    `,
    (err, result) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json(result[0]);
    }
  );
});

module.exports = router;