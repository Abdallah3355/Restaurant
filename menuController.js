import db from "../db.js";

export const getMenu = (req, res) => {
  db.query("SELECT * FROM menu_items", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

export const getMenuItem = (req, res) => {
  db.query(
    "SELECT * FROM menu_items WHERE id=?",
    [req.params.id],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data[0]);
    }
  );
};

export const addMenuItem = (req, res) => {
  const q =
    "INSERT INTO menu_items (name, description, price, category, image) VALUES (?)";
  const values = [
    req.body.name,
    req.body.description,
    req.body.price,
    req.body.category,
    req.body.image,
  ];

  db.query(q, [values], err => {
    if (err) return res.status(500).json(err);
    res.json("Menu item created");
  });
};

export const updateMenuItem = (req, res) => {
  const q =
    "UPDATE menu_items SET name=?, description=?, price=?, category=?, image=? WHERE id=?";
  const values = [
    req.body.name,
    req.body.description,
    req.body.price,
    req.body.category,
    req.body.image,
    req.params.id,
  ];

  db.query(q, values, err => {
    if (err) return res.status(500).json(err);
    res.json("Menu item updated");
  });
};

export const deleteMenuItem = (req, res) => {
  db.query(
    "DELETE FROM menu_items WHERE id=?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json("Menu item deleted");
    }
  );
};
