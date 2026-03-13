const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",   
  database: "freelance"
});

db.connect((err) => {
  if(err) {
    console.error("DB connection error:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

module.exports = db;