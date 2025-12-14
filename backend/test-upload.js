require("dotenv").config();
const { v2: cloudinary } = require("cloudinary");

// Test Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log("Testing Cloudinary configuration...");
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY ? "Set" : "Missing");
console.log("API Secret:", process.env.CLOUDINARY_API_SECRET ? "Set" : "Missing");

// Test Cloudinary connection
cloudinary.api.ping()
  .then(result => {
    console.log("✅ Cloudinary connection successful:", result);
  })
  .catch(err => {
    console.error("❌ Cloudinary connection failed:", err);
  });