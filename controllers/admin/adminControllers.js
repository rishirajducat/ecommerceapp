// const { Profiler } = require('react')
const cloudinary = require('../../cloudinary/cloudinary')
const adminDB = require('../../model/admin/adminModel')
const bcrypt = require('bcryptjs')

exports.Register = async (req, res) => {
    try {
        const { name, email, mobile, password, confirmpassword } = req.body

        // ✅ Required fields check
        if (!name || !email || !mobile || !password || !confirmpassword) {
            return res.status(400).json({ error: "All fields are required" })
        }

        // ✅ Password match check (before DB hit)
        if (password !== confirmpassword) {
            return res.status(400).json({ error: "Password and confirm password do not match" })
        }

        // ✅ Mobile validation
        if (mobile.length !== 10) {
            return res.status(400).json({ error: "Mobile must be 10 digits" })
        }

        // ✅ File check
        if (!req.file) {
            return res.status(400).json({ error: "Profile image is required" })
        }

        const file = req.file.path

        // ✅ Upload to Cloudinary
        let upload
        try {
            upload = await cloudinary.uploader.upload(file)
        } catch (err) {
            return res.status(500).json({ error: "Image upload failed" })
        }

        // ✅ Hash password
        const hashedPassword = await bcrypt.hash(password, 12)

        // ✅ Check existing user
        const preuser = await adminDB.findOne({ email })
        const mobileverification = await adminDB.findOne({ mobile })

        if (preuser) {
            return res.status(400).json({ error: "This Admin already exists" })
        }

        if (mobileverification) {
            return res.status(400).json({ error: "This Mobile already exists" })
        }

        // ✅ Create new admin
        const adminData = new adminDB({
            name,
            email,
            mobile,
            password: hashedPassword,
            profile: upload.secure_url
        })

        await adminData.save()

        // ✅ Final response
        return res.status(200).json({
            message: "Registration successful",
            data: adminData
        })

    } catch (error) {
        return res.status(500).json({
            error: error.message
        })
    }
}

exports.login = async (req, res) => {
    console.log("login api hitted or requested")
    const { email, password } = req.body;
    console.log("request body is", req.body)

    if (!email || !password) {
        res.status(400).json({ error: "all field required" })
    }

    try {
        const adminValid = await adminDB.findOne({ email: email });
        console.log("admin is", adminValid)

        if (adminValid) {
            const isMatch = await bcrypt.compare(password, adminValid.password)

            console.log("two")

            console.log("is match", isMatch)

            if (!isMatch) {
                return res.status(400).json({ error: "Invalid Credential" })
            }

            console.log("third")

            const token = await adminValid.generateAuthToken();

            console.log("token is", token)

            console.log("fourth")

            const result = {
                adminValid,
                token,
            }

            res.status(200).json({ result })
            // else {
            //     res.status(200).json("login successfuly")
            // }
        } else {
            res.status(400).json({ error: "invalid details" })
        }
    } catch (error) {
        res.status(400).json(error)
    }
}

exports.AdminVerify = async (req, res) => {
    console.log("request root user is", req.rootUser)

    const verifyAdmin = await adminDB.findOne({ _id: req.userId });
    res.status(200).json(verifyAdmin)
}

exports.logout = async (req, res) => {
    try {
        req.rootUser.tokens = req.rootUser.tokens.filter((currElem) => {
            return currElem.token !== req.token
        });

        await req.rootUser.save();

        res.status(200).json({ message: "Logout successfully" });

    } catch (error) {
        res.status(400).json({ error: "Logout failed" });
    }
}





// // const { Profiler } = require('react')
// const cloudinary = require('../../cloudinary/cloudinary')
// const adminDB = require('../../model/admin/adminModel')

// const bcrypt = require('bcryptjs')

// exports.Register = async (req, res) => {
//     // console.log('admin route called\nregister api called')
//     // console.log("request body is", req.body)
//     // console.log("request file is", req.file)

//     const { name, email, mobile, password, confirmpassword } = req.body
//     // console.log("name is", name)
//     // console.log("email is", email)
//     // console.log("mobile is", mobile)
//     // console.log("password is", password)

//     if (!name || !email || !password || !confirmpassword) {
//         return res.status(400).json({ error: "all fields are required" })
//     }

//     // if (password !== confirmpassword) {
//     //     return res.status(400).json({error : " password and confirm password not match"})
//     // }

//     const file = req.file?.path;
//     const upload = await cloudinary.uploader.upload(file);

//     // console.log("file path is", file)
//     // console.log("upload url is", uploadurl.url)

//     const hashedPassword = await bcrypt.hash(password, 12)
//     console.log("hashed password", hashedPassword)

//     try {
//         const preuser = await adminDB.findOne({ email: email });
//         const mobileverification = await adminDB.findOne({ mobile: mobile })

//         if (preuser) {
//             return res.status(400).json({ error: "This Admin is already exist" })
//         } else if (mobileverification) {
//             return res.status(400).json({ error: "This Mobile is already exist" })
//         } else if (password != confirmpassword) {
//             return res.status(400).json({ error: "Password and confirmpassword does not match" })
//         } else {
//             const adminData = new adminDB({ name, email, mobile, password: hashedPassword, profile: upload.secure_url });
//             console.log("adminData", adminData)
//             await adminData.save();

//             res.status(200).json(adminData)
//         }
//     } catch (error) {
//         res.status(400).json(error)
//     }
// }