const db = require("../db");

const FooterImage = {
  // Get all images for a footer entry
  getImagesByFooterId: async (footer_id) => {
    const [rows] = await db.query(
      "SELECT id, image_url FROM footer_images WHERE footer_id = ?",
      [footer_id]
    );
    return rows;
  },

  updateImages: async (footer_id, images) => {
    // Chỉ cập nhật các ảnh có ID (id tồn tại trong bảng)
    const updates = images.map((img) => {
      if (footer_id == 2) {
        img.id = 3;
      }
      db.query(
        "UPDATE footer_images SET image_url = ? WHERE id = ? AND footer_id = ?",
        [img.img, img.id, footer_id]
      );
    });
    await Promise.all(updates);
  },
};

module.exports = FooterImage;
