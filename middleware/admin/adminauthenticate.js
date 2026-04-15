const jwt = require('jsonwebtoken');
const adminDB = require('../../model/admin/adminModel');
const router = require('../../routes/admin/adminAuthRoutes');
const SECRET_KEY = process.env.SECRET_KEY || "ADMIN SECRETE KEY";

// Middleware Function
const adminauthenticate = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        console.log("token from authorization is", token);

        const verifyToken = jwt.verify(token, "JWT_SECRET_KEY");
        console.log("verify token is", verifyToken);

        const rootUser = await adminDB.findOne({ _id: verifyToken._id });
        console.log("root user is", rootUser);

        const index = rootUser.tokens.findIndex((currentElement) => currentElement.token == token);


        if (index === -1) {
            return res.status(400).json("already Logout")
        }

        if (!rootUser) {
            throw new Error("user not found");
        }

        req.token = token;
        req.rootUser = rootUser;
        req.userId = rootUser._id;

        next();

    } catch (error) {
        res.status(400).json({ error: "Unauthorized: No token provided" });
    }
}

module.exports = adminauthenticate;