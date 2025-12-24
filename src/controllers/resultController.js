const db = require("../config/db");
exports.verifyRoll = (req, res) => {
  const { level_name, roll_no } = req.body;

  if (!level_name || !roll_no) {
    return res.status(400).json({ message: "Level and roll number required" });
  }

  const query = `
    SELECT s.roll_no
    FROM students s
    JOIN levels l ON s.level_id = l.level_id
    WHERE s.roll_no = ? AND l.level_name = ?
  `;

  db.query(query, [roll_no, level_name], (err, rows) => {
    if (err) return res.status(500).json({ message: "DB error" });

    if (rows.length === 0) {
      return res.status(400).json({ message: "Invalid roll number for selected level" });
    }

    res.json({ message: "Roll verified" });
  });
};

exports.submitResult = (req, res) => {
  const { level_name, roll_no, minutes, seconds, marks } = req.body;

  if (!level_name || !roll_no || minutes == null || seconds == null || marks == null) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (marks < 0 || marks > 100) {
    return res.status(400).json({ message: "Marks must be between 0 and 100" });
  }

  const duration_seconds = Number(minutes) * 60 + Number(seconds);

  // validate roll + level
  const validateQuery = `
    SELECT s.roll_no
    FROM students s
    JOIN levels l ON s.level_id = l.level_id
    WHERE s.roll_no = ? AND l.level_name = ?
  `;

  db.query(validateQuery, [roll_no, level_name], (err, rows) => {
    if (err) return res.status(500).json({ message: "DB error" });

    if (rows.length === 0) {
      return res.status(400).json({ message: "Invalid roll number for selected level" });
    }

    // insert result (one-time enforced by UNIQUE constraint)
    const insertQuery = `
      INSERT INTO results (roll_no, duration_seconds, marks)
      VALUES (?, ?, ?)
    `;

    db.query(insertQuery, [roll_no, duration_seconds, marks], (err) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(400).json({ message: "Result already submitted" });
        }
        return res.status(500).json({ message: "Insert failed" });
      }

      res.json({ message: "Result submitted successfully" });
    });
  });
};
exports.getLevels = (req, res) => {
  const query = "SELECT level_name FROM levels ORDER BY level_name";

  db.query(query, (err, rows) => {
    if (err) return res.status(500).json({ message: "DB error" });
    res.json(rows);
  });
};
