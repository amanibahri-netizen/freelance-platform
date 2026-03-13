const express = require('express');
const cors = require('cors');        // <-- استدعاء مكتبة cors
const db = require('./db/index');

const app = express();

app.use(cors());                     // <-- تفعيل CORS هنا

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// كل الـ routes بعدها
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

  db.query(sql, [name, email, password], (err, result) => {
    if(err){
      console.log(err);
      res.status(500).json({message:"Error saving user"});
    } else {
      res.json({message:"User added successfully"});
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});