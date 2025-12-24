const db = require("../config/db");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "talent_hunt_secret";

exports.login = (req, res) => {
  let { username, password } = req.body;
  // Remove carriage return/newline and trim
  username = String(username).replace(/[\r\n]/g, '').trim();
  password = String(password).trim();

  db.query(
    "SELECT * FROM teachers WHERE username = ?",
    [username],
    (err, rows) => {
      if (err) {
        console.error("DB ERROR:", err);
        return res.status(500).json({ message: "Database error" });
      }
      if (!rows || rows.length === 0) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      const teacher = rows[0];
      // Ensure DB password is string and trimmed
      const dbPassword = String(teacher.password).trim();
      if (password !== dbPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      res.json({ message: "LOGIN OK" });
    }
  );
};


