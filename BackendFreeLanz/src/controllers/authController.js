const prisma = require("../prisma");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // save user
    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        role,
      },
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // cek user
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    // kalau user tidak ada
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // cek password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Wrong password",
      });
    }

    // generate token
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      message: "Login success",
      token,
      user,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

exports.getProfile = async (req, res) => {
  try {

    const user = await prisma.user.findUnique({
      where: {
        id: req.user.id,
      },
    });

    res.json(user);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

exports.updateProfile = async (req, res) => {
  try {

    const {
      username,
      bio,
      skills,
      experience,
      services,
    } = req.body;

    const user = await prisma.user.update({
      where: {
        id: req.user.id,
      },

      data: {
        username,
        bio,
        skills,
        experience,
        services,
      },
    });

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};