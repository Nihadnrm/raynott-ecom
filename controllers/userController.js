const users = require("../modals/userModal");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// ---------------- REGISTER ----------------
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check existing user
    const existing = await users.findOne({ email });
    if (existing) {
      return res.status(400).json("User already exists");
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create New User
    const newUser = new users({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(200).json("User registered successfully");

  } catch (err) {
    console.log(err);
    res.status(500).json("Server Error");
  }
};

// ---------------- LOGIN ----------------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user
    const existing = await users.findOne({ email });
    if (!existing) {
      return res.status(404).json("Invalid email or password");
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, existing.password);
    if (!isMatch) {
      return res.status(401).json("Invalid email or password");
    }

    // JWT Token
    const token = jwt.sign(
      { userId: existing._id },
      process.env.SECRETKEY,
      { expiresIn: "30d" } // Optional
    );

    res.status(200).json({
      token,
      _id: existing._id,
      username: existing.username,
      email: existing.email,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json("Server Error");
  }
};

// ---------------- GET ALL USERS ----------------
exports.getUser = async (req, res) => {
  try {
    const user = await users.find();
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json("Server Error");
  }
};
