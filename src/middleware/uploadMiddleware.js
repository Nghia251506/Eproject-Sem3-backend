const multer = require("multer");

// Lưu ảnh trong bộ nhớ
const storage = multer.memoryStorage();
const upload = multer({ storage });

module.exports = upload;
