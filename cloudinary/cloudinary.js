const cloudinary = require('cloudinary').v2

// cloudinary.config({
//     cloud_name: process.env.CLOUDINARY_CLOUD,
//     api_key: process.env.CLOUDINARY_APIKEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET
// });

cloudinary.config({
    cloud_name: "dim0qtfpf",
    api_key: "269593189293487",
    api_secret: "h7rxltTfeop9UMl-LeRXB-iMIqQ"
});


module.exports = cloudinary;