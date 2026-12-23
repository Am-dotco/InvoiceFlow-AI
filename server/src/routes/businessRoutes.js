const express = require("express");
const db = require("../config/db");

const router = express.Router();

router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM businesses",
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

router.get("/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM businesses WHERE id=?",
    [id],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json(results[0]);
    }
  );
});

router.post("/", (req, res) => {
  const {
    business_name,
    owner_name,
    gstin,
    phone,
    email,
    address,
    invoice_prefix,
  } = req.body;

  db.query(
    `
    INSERT INTO businesses
    (
      business_name,
      owner_name,
      gstin,
      phone,
      email,
      address,
      invoice_prefix
    )
    VALUES (?,?,?,?,?,?,?)
    `,
    [
      business_name,
      owner_name,
      gstin,
      phone,
      email,
      address,
      invoice_prefix,
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      const businessId =
        result.insertId;

      const username =
        invoice_prefix.toLowerCase() +
        businessId;

      const password =
        invoice_prefix.toUpperCase() +
        "@123";

      db.query(
        `
        INSERT INTO users
        (
          name,
          email,
          password,
          business_id
        )
        VALUES (?,?,?,?)
        `,
        [
          owner_name,
          email,
          password,
          businessId,
        ],
        (err) => {

          if (err) {
            return res.status(500).json({
              error: err.message,
            });
          }

          res.json({
            message:
              "Business Created Successfully",
            username,
            password,
            businessId,
          });

        }
      );

    }
  );
});

router.put("/:id", (req, res) => {

  const id = req.params.id;

  const {
    business_name,
    gstin,
    phone,
    email,
    address,
    invoice_prefix,
  } = req.body;

  db.query(
    `
    UPDATE businesses
    SET
    business_name=?,
    gstin=?,
    phone=?,
    email=?,
    address=?,
    invoice_prefix=?
    WHERE id=?
    `,
    [
      business_name,
      gstin,
      phone,
      email,
      address,
      invoice_prefix,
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
          "Business Updated Successfully",
      });

    }
  );

});

module.exports = router;