const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth'); // لحماية مسارات الإدارة

// 1. إنشاء طلب جديد (مفتوح للجميع)
router.post('/', async (req, res) => {
    try {
        const { customerName, phone, address, items, totalPrice } = req.body;

        const newOrder = new Order({
            customerName,
            phone,
            address,
            items,
            totalPrice
        });

        await newOrder.save();
        res.status(201).json({ message: "تم إرسال طلبك بنجاح! ✅", order: newOrder });
    } catch (err) {
        res.status(500).json({ message: "خطأ في إرسال الطلب", error: err.message });
    }
});

// 2. جلب جميع الطلبات (للمدمن فقط)
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: "خطأ في جلب الطلبات" });
    }
});

// 3. تحديث حالة الطلب (للمدمن فقط - مثلاً من pending إلى preparing)
router.put('/:id', auth, async (req, res) => {
    try {
        const { status } = req.body;
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id, 
            { status }, 
            { new: true }
        );
        res.json(updatedOrder);
    } catch (err) {
        res.status(500).json({ message: "خطأ في تحديث الطلب" });
    }
});

// 4. حذف طلب (للمدمن فقط)
router.delete('/:id', auth, async (req, res) => {
    try {
        await Order.findByIdAndDelete(req.params.id);
        res.json({ message: "تم حذف الطلب بنجاح ✅" });
    } catch (err) {
        res.status(500).json({ message: "خطأ في حذف الطلب" });
    }
});

module.exports = router;