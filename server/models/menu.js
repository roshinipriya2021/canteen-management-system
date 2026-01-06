const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, default: 'Snacks' }, // Add this line
    isAvailable: { type: Boolean, default: true },
    isSpecial: { type: Boolean, default: false }
});
module.exports = mongoose.model('Menu', menuSchema);