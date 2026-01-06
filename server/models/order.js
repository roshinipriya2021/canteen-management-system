const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    studentId: { type: String, required: true }, // College ID
    items: [{
        foodItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Menu' },
        name: String,
        quantity: { type: Number, default: 1 }
    }],
    totalAmount: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['Pending', 'Preparing', 'Ready', 'Completed'], 
        default: 'Pending' 
    },
    paymentStatus: { type: String, default: 'Cash on Collection' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);