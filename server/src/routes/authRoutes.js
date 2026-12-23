const express = require("express");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const router = express.Router();

const SECRET_KEY = "invoiceflowsecret";

router.get("/login", (req, res) => {
  res.json({
    message: "Auth Route Working",
  });
});

router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, password],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Registration Successful",
      });
    }
  );
});

router.post("/forgot-password", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "UPDATE users SET password=? WHERE email=?",
    [password, email],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "User Not Found",
        });
      }

      res.json({
        message: "Password Updated Successfully",
      });
    }
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    (err, results) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      if (results.length === 0) {
        return res.status(401).json({
          message: "User Not Found",
        });
      }

      const user = results[0];

      if (user.password !== password) {
        return res.status(401).json({
          message: "Invalid Password",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
        },
        SECRET_KEY,
        {
          expiresIn: "1d",
        }
      );

      res.json({
        message: "Login Success",
        token,
        user: {
  id: user.id,
  name: user.name,
  email: user.email,
  business_id: user.business_id,
},

      });

    }
  );
});

module.exports = router;