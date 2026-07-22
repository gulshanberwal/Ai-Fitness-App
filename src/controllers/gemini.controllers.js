import ai from "../config/gemini.js";
import workoutDietModel from "../models/workoutdiet.model.js";
import chatModel from "../models/chats.model.js";


export async function generateResponse(req, res) {
    console.log("req aai", req.body)
    const { age, gender, height, weight, goal, activitylevel, bmi, timesaweek, diettimesaday, workouttime, workoutsat } = req.body;

    if (!age || !gender || !height || !weight || !goal || !activitylevel || !bmi || !timesaweek || !diettimesaday || !workouttime || !workoutsat) {
        return res.status(403).json({ message: "Insufficient Credentials" })
    }
    console.log("req ke credentials check kare")
    console.log(age, gender, height, weight, goal, activitylevel, bmi, timesaweek, diettimesaday, workouttime, workoutsat)

    const alreadyPlanExists = await workoutDietModel.findOne({
        author: req.user.id
    })
    if (alreadyPlanExists) {
        return res.status(409).json({ message: "Workout plan already exists with this account!" })
    }
    console.log("already plan check kara")
    console.log(req.user.id)

    try {
        console.log("called ai")
        const aiResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `
        Create a workout and diet plan for:

        Age: ${age}
        Gender: ${gender}
        Height: ${height}cm
        Weight: ${weight}kg
        ActivityLevel: ${activitylevel}
        Bmi: ${bmi}
        Goal: ${goal}
        
        Workout Days Per Week: ${timesaweek}
        Workout Duration: ${workouttime} minutes
        Meals Per Day: ${diettimesaday}
        workout at ${workoutsat}

        Return ONLY valid JSON matching this structure:

        {
        "workout": [
            {
            "day": "Monday",
            "exercises": [
                {
                "name": "Bench Press",
                "sets": 4,
                "reps": 8,
                "rest": "90 seconds"
                }
            ]
            }
        ],

        targetcalories: 2800,
        targetprotein: 100,

        "diet": [
            {
            "mealName": "Breakfast",
            "mealTime": "8:00 AM",
            "foods": [
                {
                "foodName": "Oats",
                "quantity": "100g"
                }
            ]
            }
        ]
        }
        
        All numeric fields MUST be numbers, not strings.

        Do not return markdown.
        Do not return explanations.
        Return only JSON.

      `,
            config: {
                responseMimeType: "application/json"
            }
        });
        console.log("response came")
        const plan = JSON.parse(aiResponse.text);
        console.log(JSON.parse(aiResponse.text))
        console.log("json parsed")

        const savedPlan = await workoutDietModel.create({
            author: req.user.id,
            ...plan
        })
        console.log("plan save hua")

        res.status(201).json({
            success: true,
            plan: savedPlan
        });

        console.log("right response sahi hua")
    } catch (error) {
        console.log(error);
        console.log(error.message);
        console.log(error.stack);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


export async function chatwithgemini(req, res) {
    const { message, chatId } = req.body;

    if (!message) {
        return res.status(403).json({ message: "Insufficient Credentials" })
    }

    const chatTitle = message.slice(0, 40);

    try {

        const aiResponse = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `
            You are a fitness assistant.
            Topics: fitness, food, gym, health
            Do not answer questions from other topics. Just say "Sorry, I am a fitness coach, I cannot answer questions on other topics." and some polite emojis


            Formatting rules:
            - Use markdown.
            - Use clear headings.
            - Use bullet points.
            - Keep paragraphs short.
            - Explain concepts step by step.
            - Highlight important points using bold text.
            - Avoid giant walls of text.

            User Question:
            ${message}
            `,
        });

        const answer = aiResponse.text;

        if (!chatId) {

            const chat = await chatModel.create({
                author: req.user.id,
                title: chatTitle + "....",
                messages: [
                    {
                        role: "user",
                        content: message,
                    },
                    {
                        role: "assistant",
                        content: answer,
                    },
                ],
            });

            return res.status(201).json({ message: "Chat created successfully", chat })

        }

        const chat = await chatModel.findByIdAndUpdate(chatId, {
            $push: {
                messages: {
                    $each: [
                        {
                            role: "user",
                            content: message,
                        },
                        {
                            role: "assistant",
                            content: answer,
                        },
                    ],
                },
            },
        });

        if (!chat) {
            console.log("Invalid chatId")
            return res.status(400).json({ message: "Invalid chatId" })
        }

        res.status(201).json({
            message: "Chat updated successfully",
            newMessages: [
                {
                    role: "user",
                    content: message,
                },
                {
                    role: "assistant",
                    content: answer,
                },
            ],
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error, please try again." })
    }
}