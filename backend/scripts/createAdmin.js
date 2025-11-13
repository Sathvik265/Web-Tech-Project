/**
 * Usage: copy .env.example to .env, set MONGO_URI and JWT_SECRET, then:
 * cd backend
 * npm install
 * node scripts/createAdmin.js
 */

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const connectDB = require("../config/db");

const run = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    const email = process.env.ADMIN_EMAIL || "admin@phiso.local";
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("Admin already exists:", email);
      process.exit(0);
    }
    const password = process.env.ADMIN_PASSWORD || "AdminPass123";
    const passwordHash = await bcrypt.hash(password, 10);
    const admin = new User({
      name: "Admin",
      email,
      passwordHash,
      role: "admin",
    });
    await admin.save();
    console.log("Admin user created:", email, "password:", password);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
