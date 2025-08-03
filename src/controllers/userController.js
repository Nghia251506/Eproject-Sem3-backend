const User = require("../models/userModel");
const bcrypt = require("bcrypt");

const saltRounds = 10;

const getAllUsers = async (req, res) => {
  try {
    const users = await User.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Lỗi hệ thống" });
  }
}

const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.getUserById(id);
    if (!user) return res.status(404).json({ error: "User không tồn tại" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Lỗi hệ thống" });
  }
}

const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;
  try {
    const user = await User.getUserById(id);
    if (!user) return res.status(404).json({ error: "User không tồn tại" });

    const updated_at = new Date();
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    await User.updateUser(id, name, email, hashedPassword, role, updated_at);
    res.json({ message: "Cập nhật user thành công" });
  } catch (err) {
    res.status(500).json({ error: "Lỗi hệ thống" });
  }
}

module.exports = { getAllUsers, getUserById, updateUser };