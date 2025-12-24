const jwt = require("jsonwebtoken");

const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";
const JWT_SECRET = process.env.JWT_SECRET || "talent_hunt_secret";

exports.adminLogin = (req, res) => {


  // Trim whitespace and lowercase username for both username and password
  const username = String(req.body.username).trim().toLowerCase();
  const password = String(req.body.password).trim();
  console.log("ADMIN LOGIN ATTEMPT:", { username, password });

  if (username !== ADMIN_USER || password !== ADMIN_PASS) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const token = jwt.sign({ role: "admin" }, JWT_SECRET, {
    expiresIn: "6h"
  });

  res.json({ token });
};
