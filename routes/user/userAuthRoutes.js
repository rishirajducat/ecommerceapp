// const express = require("express");
// const router = new express.Router();
// const userupload = require("../../multerconfig/user/userStorageConfig")
// const userController = require("../../controllers/user/userControllers")
// const userauthenticate = require("../../middleware/user/userauthenticate")
// //const adminauthenticate = require("../../middleware/admin/adminauthenticat")


// //user Auth Routes
// router.post("/register", userupload.single("userprofile"), userController.userRegister);
// router.get("/login", userController.login)

// router.get("/userloggedin", userauthenticate, userController.userverify);
// router.get("/logout", userauthenticate, userController.logout)

// module.exports = router;


const express = require("express");
const router = new express.Router();

const userAuthController = require("./../../controllers/user/userControllers");
const userUpload = require("./../../multerconfig/user/userStorageConfig");
const userauthenticate = require("../../middleware/user/userauthenticate");
const adminauthenticate = require("../../middleware/admin/adminauthenticate");

router.post(
    "/register",
    userUpload.single("user_profile"),
    userAuthController.Register,
);

router.post("/login", userAuthController.Login);
router.get("/userverify", userauthenticate, userAuthController.userVerify);
router.get("/logout", userauthenticate, userAuthController.logout);

router.get("/getAlluser", adminauthenticate, userAuthController.getAlluser);
router.delete( "/userdelete/:userid",adminauthenticate,userAuthController.userDelete,);

module.exports = router;