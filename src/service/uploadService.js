const fs = require("fs");
const path = require("path");

const uploadToLocal = async (imageBuffer, originalName) => {
  try {
    // Đảm bảo thư mục uploads tồn tại
    const uploadDir = path.join(__dirname, "../../uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Tạo tên file duy nhất (thêm timestamp)
    const ext = path.extname(originalName) || ".jpg";
    const baseName = path.basename(originalName, ext);
    const fileName = `${baseName}-${Date.now()}${ext}`;
    const filePath = path.join(uploadDir, fileName);

    // Ghi file vào thư mục uploads
    fs.writeFileSync(filePath, imageBuffer);

    // Đường dẫn trả về (có thể cần chỉnh lại cho phù hợp với server static)
    return `/uploads/${fileName}`;
  } catch (error) {
    console.error("Lỗi upload ảnh lên local:", error);
    throw new Error("Không thể upload ảnh lên server");
  }
};

module.exports = { uploadToLocal };
