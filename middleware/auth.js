const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const token = req.header('x-auth-token');
    
    // 1. التحقق من وجود التوكن
    if (!token) {
        return res.status(401).json({ message: "الوصول ممنوع، لا يوجد توكن" });
    }

    try {
        // 2. التحقق من صحة التوكن
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // إضافة بيانات المستخدم للطلب لكي نستخدمها لاحقاً
        req.user = decoded;
        
        next();
    } catch (ex) {
        // 3. طباعة الخطأ في الكونسول لمعرفة السبب الحقيقي (تنتهي الصلاحية أم توكن خاطئ؟)
        console.error("JWT Error:", ex.message);
        
        // إرسال رسالة نصية واضحة بدلاً من كائن
        res.status(400).json({ message: "التوكن غير صالح أو انتهت صلاحيته" });
    }
};