const express = require('express');
const router = express.Router();
const Meal = require('../models/Meal');
const auth = require('../middleware/auth');
const { cloudinary, upload } = require('../config/cloudinary');
const Joi = require('joi');

const validateMeal = (meal) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required(),
        price: Joi.number().positive().required(),
        category: Joi.string().required(),
        description: Joi.string().allow('')
    });
    return schema.validate(meal);
};

const getPublicIdFromUrl = (url) => {
    const parts = url.split('/');
    return parts.slice(-2).join('/').split('.')[0];
};

// 1. جلب الكل
router.get('/', async (req, res) => {
    try {
        const meals = await Meal.find();
        res.json(meals);
    } catch (err) { res.status(500).json({ message: "خطأ في الجلب" }); }
});

// 2. إضافة وجبة
router.post('/', [auth, upload.single('image')], async (req, res) => {
    try {
        const { error } = validateMeal(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });
        if (!req.file) return res.status(400).json({ message: "يرجى رفع صورة" });

        const meal = new Meal({
            name: req.body.name,
            price: Number(req.body.price),
            description: req.body.description,
            category: req.body.category,
            imageUrl: req.file.path
        });
        await meal.save();
        res.status(201).json(meal);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
});

// 3. تعديل وجبة (تم إضافة حذف الصورة القديمة)
router.put('/:id', [auth, upload.single('image')], async (req, res) => {
    try {
        const { error } = validateMeal(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const existingMeal = await Meal.findById(req.params.id);
        if (!existingMeal) return res.status(404).json({ message: "الوجبة غير موجودة" });

        const updateData = { ...req.body };

        // إذا أرسل المستخدم صورة جديدة، نحذف القديمة من Cloudinary
        if (req.file) {
            if (existingMeal.imageUrl) {
                const oldPublicId = getPublicIdFromUrl(existingMeal.imageUrl);
                await cloudinary.uploader.destroy(oldPublicId);
            }
            updateData.imageUrl = req.file.path;
        }

        const meal = await Meal.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json(meal);
    } catch (err) {
        res.status(500).json({ message: "خطأ في التعديل" });
    }
});

// 4. حذف وجبة
router.delete('/:id', auth, async (req, res) => {
    try {
        const meal = await Meal.findById(req.params.id);
        if (!meal) return res.status(404).json({ message: "الوجبة غير موجودة" });

        if (meal.imageUrl) {
            await cloudinary.uploader.destroy(getPublicIdFromUrl(meal.imageUrl));
        }
        await Meal.findByIdAndDelete(req.params.id);
        res.json({ message: "تم الحذف بنجاح ✅" });
    } catch (err) {
        res.status(500).json({ message: "خطأ في الحذف" });
    }
});

module.exports = router;