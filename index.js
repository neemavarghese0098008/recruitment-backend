// ---------- IMPORTS ----------
const express = require("express");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const dns = require("dns");
require("dotenv").config();
const postRoutes = require("./router/postRoutes");
const adminRoutes = require("./router/adminRoutes"); 

// ---------- CONFIG ----------
dns.setServers(["1.1.1.1"]);

const app = express();

// ---------- DATABASE ----------
const connectDB = require("./config/db");
connectDB();

// ---------- MIDDLEWARE ----------
app.use(cors());
app.use(express.json());


// ---------- 🔥 MULTER CONFIG (PASTE HERE) ----------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// serve images
app.use("/uploads", express.static("uploads"));

// ---------- IMAGE UPLOAD API ----------
app.post("/api/upload", upload.single("image"), (req, res) => {
  res.json({
    imageUrl: `http://localhost:3000/uploads/${req.file.filename}`,
  });
});


// ---------- ROUTES ----------
const userRoute = require("./router/userRoute");
const paymentRoutes = require("./router/paymentRoutes");


app.use("/api/admin", adminRoutes);
app.use("/api", userRoute);
app.use("/api/payment", paymentRoutes);
app.use("/api", postRoutes);

// ---------- TEST ----------
app.get("/", (req, res) => {
  res.send("Welcome to recruitment system");
});

// ---------- SERVER ----------
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Recruitment server running on port", PORT);
});