import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        unique: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female", "Other"]
    },
    height: {
        type: Number,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    goal: {
        type: Number,
        required: true
    },
    activitylevel: {
        type: String,
        required: true,
        enum: ["Light", "Moderate", "High", "Very High"]
    },
    bmi: {
        type: Number,
        required: true
    },
    workoutsat: {
        type: String,
        required: true,
        enum: ["gym", "home"]
    },
    timesaweek: { type: Number, required: true },
    workouttime: { type: Number, required: true },
    diettimesaday: { type: Number, required: true },
})

const profileModel = mongoose.model("profiles", profileSchema);

export default profileModel;