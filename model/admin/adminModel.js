const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')


const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    mobile: {
        type: String,
        required: true,
        unique: true,
        minlength: 10,
        maxlength: 10
    },
    password: {
        type: String,
        required: true
    },
    profile: {
        type: String,
        required: true
    },
    tokens: [
        {
            token: {
                type: String,
                required: true
            }
        }
    ]
});


adminSchema.methods.generateAuthToken = async function () {
    try {
        let newtoken = jwt.sign({ _id: this._id }, "JWT_SECRET_KEY", {
            expiresIn: "1d"
        });


        this.tokens = this.tokens.concat({ token: newtoken });
        console.log("first.............");

        console.log("token", newtoken);


        await this.save();

        console.log("second.............");

        return newtoken;
    } catch (error) {
        res.status(400).json({ error: error })
    }
}

const adminDB = new mongoose.model("admins", adminSchema);

module.exports = adminDB