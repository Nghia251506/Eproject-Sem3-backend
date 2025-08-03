const db = require("../db");

const getAllAbouts = async () => {
    const [rows] = await db.query("SELECT * FROM about WHERE id = 1");
    return rows[0];
};

const updateAbout = async (title, content) => {
    const about = getAllAbouts();
    if (about) {
        await db.query("UPDATE about SET title = ?, content = ? WHERE id = 1", [title, content]);
        return true;
    } else {
        await db.query("INSERT INTO about (id, title, content) VALUES (1, ?, ?)", [title, content]);
        return true;
    }
};

module.exports = {
    getAllAbouts,
    updateAbout
};