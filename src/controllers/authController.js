const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const { generateRefreshToken, generateAccessToken } = require("./jwtTokenController");
const jwt = require("jsonwebtoken");

const saltRounds = 10;

const handleRegister = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const user = await User.getUserByEmail(email);
    if (user) return res.status(400).json({ error: "Email đã tồn tại" });

    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const userId = await User.addUser(
      name,
      email,
      hashedPassword,
      "user",
      new Date()
    );
    res.json({ message: "Đăng ký thành công", userId });
  } catch (err) {
    res.status(500).json({ error: "Lỗi hệ thống" });
  }
};

const handleLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.getUserByEmail(email);
    if (!user) return res.status(400).json({ error: "Email không tồn tại" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Sai mật khẩu" });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    console.log("Generated refreshToken:", refreshToken); // Debug

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Chỉ bật trên production
      sameSite: "none", // Giúp hoạt động nếu frontend khác domain
      path: "/",
    });

    res.json({ accessToken });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi hệ thống" });
  }
};


const handleRefreshToken = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(401).json({ message: "Không có refresh token" });
  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Refresh token hết hạn" });

    const newAccessToken = generateAccessToken(user);
    res.json({ accessToken: newAccessToken });
  });
}

module.exports = { handleRegister, handleLogin, handleRefreshToken };