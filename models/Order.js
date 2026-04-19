const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    items: [
        {
            mealId: { 
                type: mongoose.Schema.Types.ObjectId, 
                ref: 'Meal', 
                required: true 
            },
            name: String,
            quantity: { type: Number, default: 1 },
            price: Number
        }
    ],
    totalPrice: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['pending', 'preparing', 'delivered', 'cancelled'], 
        default: 'pending' 
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);