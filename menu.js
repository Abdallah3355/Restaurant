import express from "express";
import  db  from "../db.js";

const router = express.Router();

// GET all menu items
router.get("/", (req, res) => {
    const q = "SELECT * FROM menu_items";
    db.query(q, (err, data) => {
        if (err) return res.status(500).json(err);
        res.json(data);
    });
});

export default router;
