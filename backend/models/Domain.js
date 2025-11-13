const mongoose = require("mongoose");

const DomainSchema = new mongoose.Schema(
  {
    domainName: { type: String, required: true },
    bodyPart: { type: String, required: true },
    description: { type: String, required: true },
    recommendations: { type: String },
    doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Domain", DomainSchema);
