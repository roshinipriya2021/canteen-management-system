const express = require('express');
const router = express.Router();
const Menu = require('../models/menu');

// 1. ADD NEW ITEM (Updated to handle isSpecial)
router.post('/add', async (req, res) => {
    try {
        const { name, price, isSpecial } = req.body;
        const newItem = new Menu({
            name,
            price,
            isSpecial: isSpecial || false, // Default to false if not provided
            isAvailable: true
        });
        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 2. GET ALL ITEMS
router.get('/all', async (req, res) => {
    try {
        const items = await Menu.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. UPDATE ITEM (Toggle Availability OR Special status)
router.patch('/update/:id', async (req, res) => {
    try {
        // This allows you to update availability OR special status
        const updatedItem = await Menu.findByIdAndUpdate(
            req.params.id, 
            req.body, // Use req.body to allow updating any field
            { new: true }
        );
        res.json(updatedItem);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
// 4. DELETE ITEM (Admin only)
router.delete('/delete/:id', async (req, res) => {
    try {
        await Menu.findByIdAndDelete(req.params.id);
        res.json({ message: "Item deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
module.exports = router;