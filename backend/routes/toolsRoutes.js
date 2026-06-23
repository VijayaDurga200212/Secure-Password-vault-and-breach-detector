const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const axios = require("axios");

router.post("/breach", async(req, res) => {
    try {
        const password = req.body.password;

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

        const found = response.data
            .split("\r\n")
            .some(line => line.split(":")[0] === suffix);

        res.json({
            status: found ? "BREACHED" : "SAFE"
        });

    } catch (err) {
        res.status(500).json("Error checking breach");
    }
});

module.exports = router;