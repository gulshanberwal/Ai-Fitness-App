import nodemailer from "nodemailer"

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Configure the transporter 
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, // Replace with your email
        pass: process.env.EMAIL_PASS, // Replace with your App Password
    },
});

// 3. Function to send the email
async function sendVerificationCode(userEmail) {
    const otpCode = generateOTP();

    const mailOptions = {
        from: '"Fitness App" dialux7665@gmail.com',
        to: userEmail,
        subject: 'Your Verification Code',
        text: `Your 6-digit verification code is: ${otpCode}`,
        html: `<b>Your 6-digit verification code is:</b> <h1>${otpCode}</h1>`,
    };

    try {
        console.log("emal send hona start hua")
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ', info.messageId);

        return otpCode;
    } catch (error) {
        console.error('Error sending email: ', error);
        // FIX 2: Throw the error or return null so your backend route knows it failed
        throw new Error("Failed to send verification email");
    }
}

export default sendVerificationCode;