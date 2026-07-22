import mongoose from "mongoose";

const usageSchema = new mongoose.Schema({
    date: {
        type: String,
        required: true,
        unique: true
    },
    requests: {
        type: Number,
        default: 0
    }
});

export default mongoose.model("usage", usageSchema);