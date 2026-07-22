import mongoose from "mongoose";

const temporaryUserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 6,
        maxlength: 16,
        trim: true
    },
    profileimage: {
        type: String,
        default: ""
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    otp: String,
    otpExpiresAt: {
        type: Date,
        // Date.now() mein 10 minutes add karne ke liye math calculation
        default: () => new Date(Date.now() + 10 * 60 * 1000)
    },
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
        expires: 0
    }
});

const temporaryUserModel = mongoose.model("temporary-users", temporaryUserSchema);

export default temporaryUserModel;