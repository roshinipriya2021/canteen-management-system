const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
// This route allows the Admin to see ALL orders
router.get('/all', async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 }); // Newest orders first
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/place', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (err) {
        console.error("Order Error:", err);
        res.status(400).json({ message: err.message });
    }
});
// Route to update order status (e.g., from Pending to Accepted)
router.put('/update-status/:id', async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json(updatedOrder);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
router.delete('/delete/:id', async (req, res) => {
    try {
        await Order.findByIdAndDelete(req.params.id);
        res.json({ message: "Order deleted from database" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
module.exports = router; // <--- MAKE SURE THIS LINE IS THERE