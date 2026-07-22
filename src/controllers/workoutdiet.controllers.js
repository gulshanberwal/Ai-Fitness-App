import workoutDietModel from "../models/workoutdiet.model.js";

export async function getPlan(req, res) {

    try {
        const plan = await workoutDietModel.findOne({
            author: req.user.id
        })

        res.status(200).json({
            message: "plan fatched successfully",
            plan
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error!" })
    }

}

export async function updateTargets(req, res) {
    const { targetcalories, targetprotein } = req.body;

    if (!targetcalories || !targetprotein) {
        return res.status(401).json({ message: "Insufficient credentials" })
    }

    try {
        const updatedTargets = await workoutDietModel.findOneAndUpdate(
            { author: req.user.id },
            {
                targetcalories,
                targetprotein
            },
            { returnDocument: "after" }
        );

        console.log(updatedTargets)

        res.status(200).json({
            message: "Targets updated successfully",
            updatedPlan: updatedTargets
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export async function updateWorkout(req, res) {
    try {
        const { workout } = req.body;

        const plan = await workoutDietModel.findOneAndUpdate(
            { author: req.user.id },
            { workout },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        res.status(200).json({
            message: "Workout updated successfully",
            workout: plan.workout,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error!",
        });
    }
}

export async function updateDiet(req, res) {
    try {
        const { diet } = req.body;

        const plan = await workoutDietModel.findOneAndUpdate(
            { author: req.user.id },
            { diet },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        res.status(200).json({
            message: "Diet updated successfully",
            diet: plan.diet,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error",
        });
    }
}