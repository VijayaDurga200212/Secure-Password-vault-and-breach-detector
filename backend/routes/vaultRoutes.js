const express = require("express");
const router = express.Router();
const Vault = require("../models/Vault");
const CryptoJS = require("crypto-js");
const crypto = require("crypto");
const axios = require("axios");

/* ===== helper: breach check ===== */
const isPasswordBreached = async (password) => {
  const sha1 = crypto
    .createHash("sha1")
    .update(password)
    .digest("hex")
    .toUpperCase();

  const prefix = sha1.substring(0, 5);
  const suffix = sha1.substring(5);

  const response = await axios.get(
    `https://api.pwnedpasswords.com/range/${prefix}`
  );

  return response.data
    .split("\r\n")
    .some(line => line.split(":")[0] === suffix);
};

/* ================= ADD ================= */
router.post("/add", async (req, res) => {
  const { website, username, password, userId } = req.body;

  const encryptedPassword = CryptoJS.AES.encrypt(
    password,
    process.env.SECRET_KEY
  ).toString();

  await new Vault({
    website,
    username,
    password: encryptedPassword,
    userId
  }).save();

  res.json({ message: "Password saved" });
});

/* ================= VIEW + BREACH CHECK ================= */
router.post("/view", async (req, res) => {
  const vaults = await Vault.find({ userId: req.body.userId });

  const result = [];

  for (const v of vaults) {
    const decrypted = CryptoJS.AES.decrypt(
      v.password,
      process.env.SECRET_KEY
    ).toString(CryptoJS.enc.Utf8);

    const breached = await isPasswordBreached(decrypted);

    // update breach status
    await Vault.findByIdAndUpdate(v._id, {
      isBreached: breached,
      lastBreachCheckedAt: new Date()
    });

    result.push({
      ...v._doc,
      password: decrypted,
      isBreached: breached
    });
  }

  res.json(result);
});

/* ================= UPDATE ================= */
router.put("/update/:id", async (req, res) => {
  const encrypted = CryptoJS.AES.encrypt(
    req.body.password,
    process.env.SECRET_KEY
  ).toString();

  await Vault.findByIdAndUpdate(req.params.id, {
    password: encrypted,
    isBreached: false, // reset until rechecked
    updatedAt: new Date()
  });

  res.json({ message: "Password updated" });
});

/* ================= DELETE ================= */
router.delete("/:id", async (req, res) => {
  await Vault.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
