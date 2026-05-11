const fs = require("fs");
const path = require("path");
const db = require("./database");

const sqlPath = path.join(__dirname, "Create-db.sql");
const sql = fs.readFileSync(sqlPath, "utf8");

db.exec(sql, (error) => {
  if (error) {
    console.log("Database setup error:", error.message);
  } else {
    console.log("Database setup complete");
  }

  db.close();
});