const ExcelJS = require("exceljs");
const db = require("../config/db");

exports.exportResults = async (req, res) => {
  try {
    const query = `
      SELECT 
        l.level_name AS Level,
        s.roll_no AS Roll_No,
        r.marks AS Marks,
        r.duration_seconds AS Duration_Seconds,
        r.submitted_at AS Submitted_At
      FROM results r
      JOIN students s ON r.roll_no = s.roll_no
      JOIN levels l ON s.level_id = l.level_id
      ORDER BY l.level_name, r.marks DESC, r.duration_seconds ASC
    `;

    db.query(query, async (err, rows) => {
      if (err) return res.status(500).json({ message: "DB error" });

      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet("Results");

      sheet.columns = [
        { header: "Level", key: "Level", width: 20 },
        { header: "Roll Number", key: "Roll_No", width: 20 },
        { header: "Marks", key: "Marks", width: 10 },
        { header: "Duration (sec)", key: "Duration_Seconds", width: 15 },
        { header: "Submitted At", key: "Submitted_At", width: 25 }
      ];

      rows.forEach(row => sheet.addRow(row));

      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=Talent_Hunt_Results.xlsx"
      );

      await workbook.xlsx.write(res);
      res.end();
    });
  } catch (e) {
    res.status(500).json({ message: "Export failed" });
  }
};
exports.getLevels = (req, res) => {
  const query = "SELECT level_name FROM levels ORDER BY level_name";

  db.query(query, (err, rows) => {
    if (err) return res.status(500).json({ message: "DB error" });
    res.json(rows);
  });
};
