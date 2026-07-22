import { ImageKit } from "@imagekit/nodejs/client.js";

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer) {
    console.log("req aa gayi")
    const randomNumber = Math.floor(Math.random() * 10000);
    console.log("raste me he")
    try {
        const result = await imageKit.files.upload({
            file: buffer.toString("base64"),
            fileName: `image_${Date.now()}_${randomNumber}`
        });
        console.log("image upload bhi ho gai");
        return result;
        console.log(result)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "image upload fail on the server, please try again!" })
    }
    
}

export default uploadFile;