const mongoose = require("mongoose");

const connectDB = async () => {
  // Default to the Compass DB name 'Physio-Aid' (use MONGO_URI to override)
  const uri = process.env.MONGO_URI || "mongodb://localhost:27017/Physio-Aid";
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected to", uri);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
