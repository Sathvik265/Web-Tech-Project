const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const DOMAINS = [
  { id: "physio", name: "Physiotherapy" },
  { id: "dental", name: "Dental" },
  { id: "migraine", name: "Migraine" },
  { id: "derma", name: "Dermatology" },
  { id: "ophthal", name: "Ophthalmology" },
  { id: "mental", name: "Mental Health" },
];

router.get("/domains", authMiddleware, (req, res) => {
  // You could tailor returned domains by role in the future (e.g., doctors see more)
  res.json({ domains: DOMAINS });
});

module.exports = router;
