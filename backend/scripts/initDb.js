/**
 * Initialize database collections with validators and indexes.
 * Run with: node scripts/initDb.js
 * Make sure MONGO_URI is set in env or .env in the backend folder.
 */
require("dotenv").config();
const mongoose = require("mongoose");

const uri = process.env.MONGO_URI || "mongodb://localhost:27017/Physio-Aid";

async function run() {
  const conn = await mongoose
    .createConnection(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .asPromise();

  const db = conn.db;

  // Patients
  try {
    await db
      .createCollection("patients", {
        validator: {
          $jsonSchema: {
            bsonType: "object",
            required: ["name", "email", "password", "age", "gender", "phone"],
            properties: {
              name: { bsonType: "string" },
              email: { bsonType: "string" },
              password: { bsonType: "string" },
              age: { bsonType: "int" },
              gender: { bsonType: "string" },
              phone: { bsonType: "string" },
              createdAt: { bsonType: "date" },
            },
          },
        },
      })
      .catch(() => {});
    await db.collection("patients").createIndex({ email: 1 }, { unique: true });

    // Doctors
    await db
      .createCollection("doctors", {
        validator: {
          $jsonSchema: {
            bsonType: "object",
            required: ["name", "email", "speciality", "clinicAddress"],
            properties: {
              name: { bsonType: "string" },
              email: { bsonType: "string" },
              phone: { bsonType: "string" },
              speciality: { bsonType: "string" },
              bio: { bsonType: "string" },
              clinicAddress: { bsonType: "string" },
            },
          },
        },
      })
      .catch(() => {});
    await db.collection("doctors").createIndex({ email: 1 }, { unique: true });

    // Domains
    await db
      .createCollection("domains", {
        validator: {
          $jsonSchema: {
            bsonType: "object",
            required: ["domainName", "bodyPart", "description"],
            properties: {
              domainName: { bsonType: "string" },
              bodyPart: { bsonType: "string" },
              description: { bsonType: "string" },
              recommendations: { bsonType: "string" },
              doctor_id: { bsonType: "objectId" },
            },
          },
        },
      })
      .catch(() => {});

    // Appointments
    await db
      .createCollection("appointments", {
        validator: {
          $jsonSchema: {
            bsonType: "object",
            required: ["patient_id", "doctor_id", "date", "time", "status"],
            properties: {
              patient_id: { bsonType: "objectId" },
              doctor_id: { bsonType: "objectId" },
              date: { bsonType: "string" },
              time: { bsonType: "string" },
              status: { bsonType: "string" },
            },
          },
        },
      })
      .catch(() => {});

    console.log("Collections and indexes ensured.");
  } catch (err) {
    console.error("Error initializing DB:", err);
  } finally {
    await conn.close();
    process.exit(0);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
