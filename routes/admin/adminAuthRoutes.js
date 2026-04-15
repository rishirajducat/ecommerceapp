const express = require("express");
const router = new express.Router();

const adminAuthcontroller = require('../../controllers/admin/adminControllers')
const adminupload = require("../../multerconfig/admin/adminStorageConfig");
const adminauthenticate = require("../../middleware/admin/adminauthenticate");





//admi auth routes
// router.post("/register", adminAuthcontroller.Register)
router.post("/register", adminupload.single("admin_profile"), adminAuthcontroller.Register)
router.post("/login", adminAuthcontroller.login)


router.get("/adminVerify", adminauthenticate, adminAuthcontroller.AdminVerify)
router.get("/logout", adminauthenticate, adminAuthcontroller.logout)


module.exports = router