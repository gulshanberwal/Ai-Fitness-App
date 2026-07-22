import profileModel from "../models/profile.model.js";
import jwt from "jsonwebtoken";

export async function profileForm(req, res) {
    const { age, gender, height, weight, goal, activitylevel, bmi, workoutsat, timesaweek, workouttime, diettimesaday } = req.body;
    console.log("A request has been recieved")

    const token = req.cookies.fitnessToken;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    };
    console.log("token exists")

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log(decoded)

        const alreadyProfileExists = await profileModel.findOne({author: decoded.id})

        if(alreadyProfileExists) {
            return res.status(409).json({ message: "profile already exists" })
        }

        const profile = await profileModel.create({
            age,
            gender: gender,
            height,
            weight,
            goal,
            activitylevel,
            bmi,
            workoutsat,
            timesaweek,
            workouttime,
            diettimesaday,
            author: decoded.id
        })

        if(!profile) {
            res.status(400).json({ message: "Profile was not Created, please try again!" })
        }

        console.log("profile created")
        return res.status(201).json({ message: "Profile creation successful", profile })
        console.log("the response has been sent")
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Invalid token!" })
    }
}

export async function getProfile(req, res) {
    const token = req.cookies.fitnessToken;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const profile = await profileModel.findOne({
            author: decoded.id
        })

        if(!profile) {
            return res.status(404).json({ message: "Profile not found!" })
        }

        res.status(200).json({
            message: "Profile fatched successfully",
            profile
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong, please try again!" })
    }

}

export async function updateProfile(req, res) {
    try {
        const userId = req.user.id;

        const {
            age,
            gender,
            height,
            weight,
            goal,
            activitylevel,
            bmi,
            workoutsat,
            timesaweek,
            workouttime,
            diettimesaday
        } = req.body;

        const profile = await profileModel.findOneAndUpdate(
            { author: userId },
            {
                age,
                gender,
                height,
                weight,
                goal,
                activitylevel,
                bmi,
                workoutsat,
                timesaweek,
                workouttime,
                diettimesaday
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!profile) {
            return res.status(404).json({
                message: "Profile not found"
            });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            profile
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}