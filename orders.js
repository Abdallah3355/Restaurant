import express from "express";
import db from "../db.js";

const router = express.Router();

/* =====================
   CREATE ORDER
===================== */
router.post("/", (req, res) => {
  console.log("📦 ORDER BODY RECEIVED:", req.body);

  const { user_id, total, total_price, items } = req.body;

  // ✅ Use one single final total
  const finalTotal = Number(total ?? total_price);

  /* =====================
     VALIDATION
  ===================== */
  if (
    !user_id ||
    isNaN(finalTotal) ||
    finalTotal <= 0 ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return res.status(400).json({
      message: "Invalid order data",
      received: req.body
    });
  }

  for (const item of items) {
    if (
      !item.menu_item_id ||
      !item.quantity ||
      !item.price ||
      item.quantity <= 0 ||
      item.price <= 0
    ) {
      return res.status(400).json({
        message: "Invalid item data",
        item
      });
    }
  }

  /* =====================
     INSERT ORDER
  ===================== */
  const orderQuery =
    "INSERT INTO orders (user_id, total) VALUES (?, ?)";

  db.query(orderQuery, [user_id, finalTotal], (err, result) => {
    if (err) {
      console.error("❌ Order insert error:", err);
      return res.status(500).json(err);
    }

    const orderId = result.insertId;

    /* =====================
       INSERT ORDER ITEMS
    ===================== */
    const values = items.map(item => [
      orderId,
      item.menu_item_id,
      item.quantity,
      item.price
    ]);

    const itemsQuery =
      "INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES ?";

    db.query(itemsQuery, [values], (err) => {
      if (err) {
        console.error("❌ Order items error:", err);
        return res.status(500).json(err);
      }

      /* =====================
         SUCCESS
      ===================== */
      res.status(201).json({
        message: "✅ Order placed successfully",
        orderId,
        total: finalTotal
      });
    });
  });
});

export default router;
