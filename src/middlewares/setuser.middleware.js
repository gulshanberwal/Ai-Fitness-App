import jwt from "jsonwebtoken";

function setUser(req, res, next) {

    const token = req.cookies.fitnessToken;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded;

        next()

    } catch (error) {
        console.log("JWT varification failed!")
        return res.status(401).json({
            message: "Invalid token"
        });
    }

}


export default setUser;