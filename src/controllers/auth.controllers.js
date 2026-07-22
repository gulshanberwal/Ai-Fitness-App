import userModel from "../models/user.model.js";
import temporaryUserModel from "../models/temporary-user.model.js";
import uploadFile from "../services/storage.service.js";
import sendVerificationCode from "../services/node-mailer.service.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import validator from "validator";

export async function temporaryRegisterUser(req, res) {
    const { name, email, password } = req.body;
    console.log(name, email, password)

    const userAlreadyExists = await userModel.findOne({
        email: email
    })

    if (userAlreadyExists) {
        return res.status(409).json({ message: "email already exists!" })
    }
    console.log("email does not exist already")
    const emaiValidated = validator.isEmail(email);

    if (!emaiValidated) {
        return res.status(400).json({ message: "Please provide an valid email!" });
    };
    console.log("email validated")
    if (password.length < 8) {
        return res.status(400).json({ message: "Please provide long password!" });
    };
    console.log("password is good")
    if (name.length < 6 || name.length > 18) {
        return res.status(400).json({ message: "name should have characters between 6 and 18!" });
    };

    console.log("name is good")

    try {
        const alreadyTemporaryUserExists = await temporaryUserModel.findOne({ email: email })

        if (!alreadyTemporaryUserExists) {
            console.log("temporary user not found")
            let result
            if (req.file) {
                console.log("file to he")
                result = await uploadFile(req.file.buffer);
                console.log("result variable me file ka buffer assign hua")
            }

            const hash = await bcrypt.hash(password, 10)
            console.log("hash bana")

            const generatedOtp = await sendVerificationCode(email)


            const user = await temporaryUserModel.create({
                name,
                profileimage: result ? result.url : "",
                email,
                password: hash,
                otp: generatedOtp,

            })
            console.log("user create hua DB me")

            res.status(201).json({ message: true })
            console.log("response send ho gaya he")
        } else {
            console.log("temporary user round")
            const generatedOtp = await sendVerificationCode(email)

            const updatedOtp = await temporaryUserModel.findOneAndUpdate(
                { email: email },            // Filter: Find the document by ID
                { $set: { otp: generatedOtp, otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000) } },
                {
                    returnDocument: "after",                // Options: Return the updated document instead of the old one
                    runValidators: true       // Options: Run schema validation on the update
                }
            )
            console.log("response send hona start hua")
            res.status(201).json({ message: true })
            console.log("response send ho gaya he")

        }

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Something went wrong please try again!", error })
    }

}

export async function registerUser(req, res) {
    const { email, otp } = req.body;
    console.log(email, otp);


    try {

        const user = await temporaryUserModel.findOne({ email: email })
        console.log("user fetch hua")
        console.log(user)
        console.log(otp)

        if (!user) {
            return res.status(400).json({ message: "user not found, register again!" });
            console.log("User not found")
        }
        console.log("user not found checked")
        // 10 minute check karne ka logic
        if (new Date() > user.otpExpiresAt) {
            return res.status(400).json({ message: "OTP has expired! Please request a new one." });
        }
        console.log("otp time checked")
        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP code." });
        }
        console.log("otp is checked")

        const originalUser = await userModel.create({
            name: user.name,
            email: email,
            password: user.password,
            profileimage: user.profileimage
        })

        console.log("original user created")

        const token = jwt.sign({
            id: user._id,
        }, process.env.JWT_SECRET)
        console.log("token has been created")
        console.log(token)

        res.cookie("fitnessToken", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        })
        console.log("cookie is set")

        res.status(201).json({
            message: "User registration successful",
            user: {
                name: user.name,
                profileimage: user.profileimage,
                email: user.email
            }
        })
        console.log("res sent")
        await temporaryUserModel.deleteOne({ email: email })
        console.log("temporary user deleted")
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Something went wrong please try again!", error })
    }


};

export async function regenerateOtp(req, res) {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is missing!" })
    }

    const generatedOtp = await sendVerificationCode(email);

    const updatedOtp = await temporaryUserModel.findOneAndUpdate(
        { email: email },            // 1. Filter: Find the document by ID
        { $set: { otp: generatedOtp, otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000) } },     // 2. Update: Use $set to modify only the OTP field
        {
            new: true,                // 3. Options: Return the updated document instead of the old one
            runValidators: true       // 4. Options: Run schema validation on the update
        }
    )

    res.status(200).json({ message: "Otp has been sent to the email!" })
}

export async function loginUser(req, res) {
    const { email, password } = req.body;
    console.log(email, password)

    try {
        const user = await userModel.findOne({ email: email });

        if (!user) {
            return res.status(401).json({ message: "no user exists with this email!" })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        console.log("password matched");

        if (isMatch) {

            const token = jwt.sign({
                id: user._id
            }, process.env.JWT_SECRET)

            res.cookie("fitnessToken", token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
            });

            console.log("User login successful")

            return res.status(200).json({
                message: "User logged in successfully",
                user: {
                    name: user.name,
                    profileimage: user.profileimage,
                    email: user.email
                }
            })
        } else {
            return res.status(401).json({ message: "invalid password" })
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong please try again!", error })
    }
};

export async function updateUser(req, res) {

    try {

        const { name, profileImage } = req.body;



        const updateData = {};

        if (name) {
            if (name.length < 6 || name.length > 18) {
                return res.status(400).json({ message: "name should have characters between 6 and 18!" })
            }

            updateData.name = name;
        }

        if (req.file) {
            const result = await uploadFile(req.file.buffer);
            console.log("result variable me file ka buffer assign hua")
            updateData.profileimage = result.url;
            console.log("updateData object me bhi store hua")
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            req.user.id,
            updateData,
            {
                returnDocument: "after",
                runValidators: true,
            }
        ).select("-password");

        console.log("Database me bhi save hua")

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            updatedUser,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error",
        });
    }
}