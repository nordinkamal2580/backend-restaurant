const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// إعدادات الحساب
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// --- كود فحص الاتصال التلقائي ---
cloudinary.api.ping()
    .then(() => console.log("Cloudinary Connection: Connected ✅"))
    .catch(err => console.error("Cloudinary Connection: Failed ❌", err.message));
// ------------------------------

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'tacos_beldi_menu',
        allowed_formats: ['jpg', 'png', 'jpeg'],
        transformation: [{ width: 500, height: 500, crop: 'limit', quality: 'auto' }]
    }
});

const upload = multer({ storage: storage });

module.exports = { cloudinary, upload };