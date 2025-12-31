import mysql from "mysql";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "restaurant_app"
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL error:", err);
  } else {
    console.log("✅ MySQL connected");
  }
});

export default db;


