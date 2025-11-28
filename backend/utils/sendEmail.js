const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html, text }) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.SMTP_EMAIL, 
                pass: process.env.SMTP_PASSWORD 
            },
        });

        const info = await transporter.sendMail({
            from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`, 
            to,
            subject,
            html: html || text 
        });

        console.log("Email sent: %s", info.messageId);
        return info;
    } catch (err) {
        console.error("Error sending email:", err);
        throw err; 
    }
};

const sendUpdate = async ({ from, to, subject, html, text }) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASSWORD 
            }
        });

        const info = await transporter.sendMail({
            from: from || `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
            to,
            subject,
            html: html || text
        });

        console.log("Update Email sent: %s", info.messageId);
        return info;
    } catch (err) {
        console.error("Error sending update email:", err);
        throw err; 
    }
};

module.exports = { sendEmail, sendUpdate };
