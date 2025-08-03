const uploadService = require("../service/uploadService");

const uploadImage = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No files uploaded" });
  }

  const file = req.file;

  // Danh sách các định dạng ảnh hợp lệ
  const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
  ];

  if (!allowedMimeTypes.includes(file.mimetype)) {
    return res
      .status(400)
      .json({
        message:
          "Invalid file type. Please upload an image (JPEG, PNG, GIF, WebP).",
      });
  }

  try {
    const localUrl = await uploadService.uploadToLocal(
      file.buffer,
      file.originalname
    );
    const protocol = req.headers["x-forwarded-proto"]
      ? req.headers["x-forwarded-proto"].split(",")[0]
      : req.protocol;
    const absoluteUrl = protocol + "://" + req.get("host") + localUrl;
    res.json({ url: absoluteUrl });
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

module.exports = { uploadImage };
