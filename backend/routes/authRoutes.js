const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async(req, res) => {
    try {
        const { name, email, password } = req.body;

        // ✅ Validation
        if (!name || !email || !password) {
            return res.status(400).json("All fields are required");
        }

        // ✅ Check duplicate email
        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(400).json("Email already registered");
        }

        // ✅ Hash password
        const hashed = await bcrypt.hash(password, 10);

        // ✅ Create user
        const user = await User.create({
            name,
            email,
            password: hashed
        });

        res.status(201).json("User registered successfully");

    } catch (err) {
        console.error("REGISTER ERROR:", err);
        res.status(500).json(err.message);
    }
});

router.post("/login", async(req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json("User not found");

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json("Invalid password");

        const token = jwt.sign({ id: user._id },
            process.env.JWT_SECRET
        );

        res.json({
            token,
            name: user.name,
            userId: user._id
        });

    } catch (err) {
        console.error("LOGIN ERROR:", err);
        res.status(500).json(err.message);
    }
});

module.exports = router;