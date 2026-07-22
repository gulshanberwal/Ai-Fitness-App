import usageModel from "../models/usage.model.js";

let requestsThisMinute = 0;
let requestsToday = 0;

setInterval(() => {
    requestsThisMinute = 0;
}, 60 * 1000);


const geminiLimiter = async (req, res, next) => {

    const today = new Date().toISOString().split("T")[0];
    // Example: "2026-06-06"

    try {

        let usage = await usageModel.findOne({ date: today });

        if (!usage) {
            usage = await usageModel.create({
                date: today,
                requests: 0
            });
        }

        if (usage.requests >= 1500) {
            return res.status(429).json({
                success: false,
                message: "Daily AI limit reached. Please try again tomorrow."
            });
        }

        usage.requests += 1;
        await usage.save();

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Limiter service unavailable"
        });
    }

    if (requestsThisMinute >= 15) {
        return res.status(429).json({
            success: false,
            type: "MINUTE_LIMIT",
            message: "Per minute ai limit of the server reached. Please try again after a minute."
        });
    }


    requestsThisMinute++;
    next();
};

export default geminiLimiter;