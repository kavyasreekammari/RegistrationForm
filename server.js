const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));



// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "mysql@1234",       // your MySQL password
  database: "registration_db"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed: " + err.stack);
    return;
  }
  console.log("✅ Connected to MySQL database.");
});

// ✅ API route for registration
app.post("/register", (req, res) => {
  const { name, email, password, gender } = req.body;

  if (!name || !email || !password || !gender) {
    return res.status(400).send("All fields are required!");
  }

  const sql = "INSERT INTO users (name, email, password, gender) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, password, gender], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error saving data.");
    }
    res.send("✅ Registration successful!");
  });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
