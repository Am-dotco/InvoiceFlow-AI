const express = require("express");
const db = require("../config/db");

const router = express.Router();

router.get("/", (req, res) => {

  const business_id =
    req.query.business_id;

  db.query(
    "SELECT * FROM customers WHERE business_id = ?",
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
    name,
    email,
    phone,
    business_id,
  } = req.body;

  db.query(
    `
    INSERT INTO customers
    (
      name,
      email,
      phone,
      business_id
    )
    VALUES (?,?,?,?)
    `,
    [
      name,
      email,
      phone,
      business_id,
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Customer Added",
        id: result.insertId,
      });

    }
  );

});

router.put("/:id", (req, res) => {

  const {
    name,
    email,
    phone,
  } = req.body;

  const id =
    req.params.id;

  db.query(
    `
    UPDATE customers
    SET
    name=?,
    email=?,
    phone=?
    WHERE id=?
    `,
    [
      name,
      email,
      phone,
      id,
    ],
    (err) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message:
          "Customer Updated",
      });

    }
  );

});

router.delete("/:id", (req, res) => {

  const id =
    req.params.id;

  db.query(
    "DELETE FROM customers WHERE id=?",
    [id],
    (err) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message:
          "Customer Deleted",
      });

    }
  );

});

module.exports = router;