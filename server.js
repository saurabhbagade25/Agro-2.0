const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const db = require("./db");
const fs = require("fs");
const path = require("path");

console.log('Express module path:', require.resolve('express'));
console.log('Cors module path:', require.resolve('cors'));
console.log('Bcrypt module path:', require.resolve('bcrypt'));
console.log('DB module path:', require.resolve('./db'));

const app = express();
app.use(cors());
app.use(express.json());

const USERS_FILE = path.join(__dirname, "users.json");

// Helper to read users
const readUsers = () => {
  try {
    if (!fs.existsSync(USERS_FILE)) return [];
    const data = fs.readFileSync(USERS_FILE);
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading users file:", err);
    return [];
  }
};

// Helper to write users
const writeUsers = (users) => {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  } catch (err) {
    console.error("Error writing users file:", err);
  }
};

app.get("/", (req, res) => {
  res.json({ status: "Agro 2.0 API running (File-based Auth Mode)" });
});

const PRODUCTS_FILE = path.join(__dirname, "products.json");
const EQUIPMENT_FILE = path.join(__dirname, "equipment.json");
const SCHEMES_FILE = path.join(__dirname, "schemes.json");

// Generic header to read any json file
const readJSON = (file) => {
  try {
    if (!fs.existsSync(file)) return [];
    const data = fs.readFileSync(file);
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading file:", file, err);
    return [];
  }
};

app.get("/products", (req, res) => {
  const data = readJSON(PRODUCTS_FILE);
  res.json(data);
});

app.get("/tech", (req, res) => {
  const data = readJSON(EQUIPMENT_FILE);
  res.json(data);
});

app.get("/schemes", (req, res) => {
  const data = readJSON(SCHEMES_FILE);
  res.json(data);
});

// FILE-BASED SIGNUP
app.post("/signup", async (req, res) => {
  const { name, mobile, password } = req.body;

  const users = readUsers();
  const existingUser = users.find(u => u.mobile === mobile);

  if (existingUser) {
    return res.status(400).json({ success: false, message: "Mobile already exists" });
  }

  const hash = await bcrypt.hash(password, 10);
  const newUser = {
    id: Date.now(),
    name,
    mobile,
    password: hash,
    role: 'farmer'
  };

  users.push(newUser);
  writeUsers(users);

  console.log("New user registered locally:", name);
  res.json({ success: true });
});

// FILE-BASED LOGIN
app.post("/login", async (req, res) => {
  const { mobile, password } = req.body;

  const users = readUsers();
  const user = users.find(u => u.mobile === mobile);

  if (!user) return res.json({ success: false, message: "User not found" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.json({ success: false, message: "Invalid password" });

  res.json({
    success: true,
    user: { id: user.id, name: user.name, role: user.role }
  });
});

app.listen(5000, () => console.log("Server running on 5000"));
