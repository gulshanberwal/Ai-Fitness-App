import mongoose from "mongoose";

const workoutDietSchema = new mongoose.Schema({

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
        unique: true
    },
    workout: [
        {
            day: {
                type: String,
                required: true,
            },
            exercises: [
                {
                    name: {
                        type: String,
                        required: true,
                    },
                    sets: {
                        type: Number,
                        required: true,
                    },
                    reps: {
                        type: Number,
                        required: true,
                    },
                    rest: {
                        type: String,
                        required: true
                    }
                },
            ],
        },
    ],

    targetcalories: { type: Number, required: true },
    targetprotein: { type: Number, required: true },
    
    diet: [
        {
            mealName: String,
            mealTime: String,
            foods: [
                {
                    foodName: String,
                    quantity: String
                }
            ]
        }
    ],
    
}, { timestamps: true })

const workoutDietModel = mongoose.model("workoutsanddiets", workoutDietSchema);

export default workoutDietModel;