const db = require('../db');

const IntroductoryContent = {
  // Lấy introductory content theo id
  getIntroductoryContent: async () => {
    const [rows] = await db.query('SELECT * FROM introductory_content WHERE id = 1');
    const data = rows[0];
  
    if (!data) return null;
  
    return {
      link: data.link_youtube,
      content: data.content
    };
  },

  // Cập nhật hoặc thêm mới introductory content
  updateIntroductoryContent: async (link_youtube, content) => {
    const [rows] = await db.query('SELECT * FROM introductory_content WHERE id = 1');
    if (rows.length > 0) {
      await db.query(
        'UPDATE introductory_content SET link_youtube = ?, content = ? WHERE id = 1',
        [link_youtube, JSON.stringify(content)]
      );
      return { updated: true };
    } else {
      await db.query(
        'INSERT INTO introductory_content (id, link_youtube, content) VALUES (?, ?, ?)',
        [1, link_youtube, JSON.stringify(content)]
      );
      return { inserted: true };
    }
  }
};

module.exports = IntroductoryContent;
