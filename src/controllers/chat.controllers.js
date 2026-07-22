import chatModel from "../models/chats.model.js";

export async function deleteChat(req, res) {
    const { chatId } = req.body;

    try {
        const deletedChat = await chatModel.findOneAndDelete({
            _id: chatId,
            author: req.user.id
        })

        if (!deletedChat) {
            console.log("Chat not found");
            return res.status(404).json({ message: "You are trying to delete chat that doesn't exist!" })
        } else {
            console.log("Chat deleted");
        }

        res.status(200).json({
            message: "Chat deleted successfully",
            deleteChat
        })

    } catch (error) {
        console.log("error while deleting chat", error)
        res.status(500).json({ message: "Internal server error!" })
    }
}

export async function getAllChats(req, res) {

    try {
        const allChats = await chatModel.find({
            author: req.user.id
        }).select("title createdAt updatedAt")

        if(!allChats) {
            return res.status(404).json({ message: "There are no chats!" })
        }

        res.status(200).json({
            message: "Chats fatched successfully",
            allChats
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error!" })
    }

}

export async function getOneChat(req, res) {
    const chatId = req.params.chatId;

    try {
        const fatchedChat = await chatModel.findById(chatId).select("-author")

        if(!fatchedChat) {
        return res.status(404).json({ message: "There is no chat with this chatId" })
    }

        res.status(200).json({
            message: "Chat fatched successfully",
            fatchedChat
        })


    } catch (error) {
        console.log(error)
        res.status(400).json({ message: "Invalid chatId!" })
    }
}