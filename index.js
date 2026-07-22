// ---------- IMPORTS ----------
const express = require("express");
const multer = require("multer");
const cloudinary = require("./config/cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cors = require("cors");
const dns = require("dns");
require("dotenv").config();
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY ? "Loaded" : "Missing");
console.log("API Secret:", process.env.CLOUDINARY_API_SECRET ? "Loaded" : "Missing");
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
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "recruitment",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});

const upload = multer({ storage });

// Serve uploaded images


// ---------- IMAGE UPLOAD API ----------
app.post("/api/upload", upload.single("image"), (req, res) => {

  console.log("========== FILE ==========");
  console.log(req.file);
  console.log("==========================");

  res.json({
    imageUrl: req.file.path,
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