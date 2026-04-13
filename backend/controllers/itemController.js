const db = require('../config/db');

// CREATE ITEM
exports.createItem = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    await db.query(
      'INSERT INTO items (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [req.user.id, title, description, status]
    );

    res.json({ message: 'Item created' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET ALL ITEMS
exports.getItems = async (req, res) => {
  const [items] = await db.query(
    'SELECT * FROM items WHERE user_id = ?',
    [req.user.id]
  );
  res.json(items);
};

// UPDATE ITEM
exports.updateItem = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  await db.query(
    'UPDATE items SET title=?, description=?, status=? WHERE id=? AND user_id=?',
    [title, description, status, id, req.user.id]
  );

  res.json({ message: 'Item updated' });
};

// DELETE ITEM
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("USER FROM TOKEN:", req.user); // ✅ MOVE HERE

    await db.query(
      'DELETE FROM items WHERE id=? AND user_id=?',
      [id, req.user.id]
    );

    res.json({ message: 'Item deleted' });

  } catch (error) {
    console.error("DELETE ERROR:", error);
    res.status(500).json({ message: 'Server error' });
  }
};