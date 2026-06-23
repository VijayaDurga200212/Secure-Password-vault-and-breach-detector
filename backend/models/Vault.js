const mongoose = require("mongoose");

const VaultSchema = new mongoose.Schema(
  {
    userId: String,
    website: String,
    username: String,
    password: String,

    // 🔔 Breach tracking
    isBreached: { type: Boolean, default: false },
    lastBreachCheckedAt: Date,
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Vault", VaultSchema);
