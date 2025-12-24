const bcrypt = require("bcrypt");
const db = require("./src/config/db");

db.query("SELECT teacher_id FROM teachers", async (err, rows) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }

  for (const row of rows) {
    const plainPassword = `th${row.teacher_id}25`; // 👈 CORRECT LOGIC
    const hashed = await bcrypt.hash(plainPassword, 10);

    await new Promise((resolve, reject) => {
      db.query(
        "UPDATE teachers SET password = ? WHERE teacher_id = ?",
        [hashed, row.teacher_id],
        err => (err ? reject(err) : resolve())
      );
    });
  }

  console.log("All teacher passwords re-hashed correctly");
  process.exit(0);
});
